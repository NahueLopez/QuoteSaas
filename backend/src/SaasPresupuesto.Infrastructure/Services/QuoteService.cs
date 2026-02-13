using Microsoft.EntityFrameworkCore;
using SaasPresupuesto.Application.DTOs.Quotes;
using SaasPresupuesto.Application.Interfaces;
using SaasPresupuesto.Domain.Entities;
using SaasPresupuesto.Domain.Enums;
using SaasPresupuesto.Infrastructure.Data;

namespace SaasPresupuesto.Infrastructure.Services;

public class QuoteService : IQuoteService
{
    private readonly AppDbContext _db;

    public QuoteService(AppDbContext db) => _db = db;

    public async Task<QuoteResponse> CreateAsync(string userId, CreateQuoteRequest request)
    {
        var quote = new Quote
        {
            UserId = userId,
            QuoteNumber = request.QuoteNumber,
            ClientId = request.ClientId,
            TemplateId = request.TemplateId,
            Currency = request.Currency,
            Notes = request.Notes,
            ValidUntil = request.ValidUntil,
            Items = request.Items.Select((item, i) => new QuoteItem
            {
                Description = item.Description,
                Quantity = item.Quantity,
                UnitPrice = item.UnitPrice,
                TaxRate = item.TaxRate,
                Subtotal = item.Quantity * item.UnitPrice,
                TaxAmount = item.Quantity * item.UnitPrice * item.TaxRate / 100,
                Total = item.Quantity * item.UnitPrice * (1 + item.TaxRate / 100),
                SortOrder = i,
            }).ToList(),
        };

        // Calculate totals
        quote.SubtotalAmount = quote.Items.Sum(i => i.Subtotal);
        quote.TotalTax = quote.Items.Sum(i => i.TaxAmount);
        quote.TotalAmount = quote.Items.Sum(i => i.Total);

        _db.Quotes.Add(quote);
        await _db.SaveChangesAsync();

        return await GetByIdAsync(userId, quote.Id) ?? throw new Exception("Failed to create quote");
    }

    public async Task<QuoteResponse?> GetByIdAsync(string userId, Guid id)
    {
        var q = await _db.Quotes
            .Include(q => q.Items.OrderBy(i => i.SortOrder))
            .Include(q => q.Client)
            .FirstOrDefaultAsync(q => q.Id == id && q.UserId == userId);

        return q == null ? null : MapToResponse(q);
    }

    public async Task<List<QuoteListItemResponse>> GetAllAsync(string userId)
    {
        return await _db.Quotes
            .Where(q => q.UserId == userId)
            .Include(q => q.Client)
            .OrderByDescending(q => q.CreatedAt)
            .Select(q => new QuoteListItemResponse(
                q.Id,
                q.QuoteNumber,
                q.Status.ToString().ToLower(),
                q.TotalAmount,
                q.Currency,
                q.Client != null ? q.Client.Name : null,
                q.CreatedAt
            ))
            .ToListAsync();
    }

    public async Task<QuoteResponse?> UpdateAsync(string userId, Guid id, UpdateQuoteRequest request)
    {
        var quote = await _db.Quotes
            .Include(q => q.Items)
            .FirstOrDefaultAsync(q => q.Id == id && q.UserId == userId);

        if (quote == null) return null;

        if (request.QuoteNumber != null) quote.QuoteNumber = request.QuoteNumber;
        if (request.ClientId != null) quote.ClientId = request.ClientId;
        if (request.TemplateId != null) quote.TemplateId = request.TemplateId;
        if (request.Currency != null) quote.Currency = request.Currency;
        if (request.Notes != null) quote.Notes = request.Notes;
        if (request.ValidUntil != null) quote.ValidUntil = request.ValidUntil;
        if (request.Status != null && Enum.TryParse<QuoteStatus>(request.Status, true, out var status))
            quote.Status = status;

        if (request.Items != null)
        {
            _db.QuoteItems.RemoveRange(quote.Items);
            quote.Items = request.Items.Select((item, i) => new QuoteItem
            {
                QuoteId = quote.Id,
                Description = item.Description,
                Quantity = item.Quantity,
                UnitPrice = item.UnitPrice,
                TaxRate = item.TaxRate,
                Subtotal = item.Quantity * item.UnitPrice,
                TaxAmount = item.Quantity * item.UnitPrice * item.TaxRate / 100,
                Total = item.Quantity * item.UnitPrice * (1 + item.TaxRate / 100),
                SortOrder = i,
            }).ToList();

            quote.SubtotalAmount = quote.Items.Sum(i => i.Subtotal);
            quote.TotalTax = quote.Items.Sum(i => i.TaxAmount);
            quote.TotalAmount = quote.Items.Sum(i => i.Total);
        }

        await _db.SaveChangesAsync();
        return await GetByIdAsync(userId, id);
    }

    public async Task<bool> DeleteAsync(string userId, Guid id)
    {
        var quote = await _db.Quotes.FirstOrDefaultAsync(q => q.Id == id && q.UserId == userId);
        if (quote == null) return false;
        _db.Quotes.Remove(quote);
        await _db.SaveChangesAsync();
        return true;
    }

    // ─── Public Link ────────────────────────────────────────────────────────

    public async Task<Guid> GeneratePublicLinkAsync(string userId, Guid quoteId)
    {
        var quote = await _db.Quotes.FirstOrDefaultAsync(q => q.Id == quoteId && q.UserId == userId)
            ?? throw new KeyNotFoundException("Quote not found");

        quote.PublicToken ??= Guid.NewGuid();
        if (quote.Status == QuoteStatus.Draft) quote.Status = QuoteStatus.Sent;

        await _db.SaveChangesAsync();
        return quote.PublicToken.Value;
    }

    public async Task<QuoteResponse?> GetByPublicTokenAsync(Guid token)
    {
        var quote = await _db.Quotes
            .Include(q => q.Items.OrderBy(i => i.SortOrder))
            .Include(q => q.Client)
            .Include(q => q.User)
            .FirstOrDefaultAsync(q => q.PublicToken == token);

        if (quote == null) return null;

        // Track first view
        if (quote.ViewedAt == null)
        {
            quote.ViewedAt = DateTime.UtcNow;
            if (quote.Status == QuoteStatus.Sent) quote.Status = QuoteStatus.Viewed;
            await _db.SaveChangesAsync();
        }

        return MapToResponse(quote);
    }

    public async Task<bool> AcceptByTokenAsync(Guid token)
    {
        var quote = await _db.Quotes.FirstOrDefaultAsync(q => q.PublicToken == token);
        if (quote == null) return false;

        quote.Status = QuoteStatus.Accepted;
        quote.AcceptedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return true;
    }

    // ─── Helpers ────────────────────────────────────────────────────────────

    private static QuoteResponse MapToResponse(Quote q) => new(
        q.Id,
        q.QuoteNumber,
        q.Status.ToString().ToLower(),
        q.TemplateId,
        q.Currency,
        q.Notes,
        q.ValidUntil,
        q.SubtotalAmount,
        q.TotalTax,
        q.TotalAmount,
        q.PublicToken,
        q.ViewedAt,
        q.AcceptedAt,
        q.Client?.Name,
        q.Client?.Email,
        q.ClientId,
        q.CreatedAt,
        q.UpdatedAt,
        q.Items.Select(i => new QuoteItemDto(
            i.Id, i.Description, i.Quantity, i.UnitPrice, i.TaxRate,
            i.Subtotal, i.TaxAmount, i.Total, i.SortOrder
        )).ToList()
    );
}
