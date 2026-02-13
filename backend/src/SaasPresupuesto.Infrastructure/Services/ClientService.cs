using Microsoft.EntityFrameworkCore;
using SaasPresupuesto.Application.DTOs.Clients;
using SaasPresupuesto.Application.Interfaces;
using SaasPresupuesto.Domain.Entities;
using SaasPresupuesto.Infrastructure.Data;

namespace SaasPresupuesto.Infrastructure.Services;

public class ClientService : IClientService
{
    private readonly AppDbContext _db;

    public ClientService(AppDbContext db) => _db = db;

    public async Task<ClientResponse> CreateAsync(string userId, CreateClientRequest request)
    {
        var client = new Client
        {
            UserId = userId,
            Name = request.Name,
            Email = request.Email,
            Phone = request.Phone,
            Address = request.Address,
            TaxId = request.TaxId,
            Notes = request.Notes,
        };

        _db.Clients.Add(client);
        await _db.SaveChangesAsync();

        return MapToResponse(client, 0, 0);
    }

    public async Task<ClientResponse?> GetByIdAsync(string userId, Guid id)
    {
        var client = await _db.Clients
            .Include(c => c.Quotes)
            .FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);

        if (client == null) return null;

        return MapToResponse(
            client,
            client.Quotes.Count,
            client.Quotes.Sum(q => q.TotalAmount)
        );
    }

    public async Task<List<ClientResponse>> GetAllAsync(string userId)
    {
        return await _db.Clients
            .Where(c => c.UserId == userId)
            .Include(c => c.Quotes)
            .OrderBy(c => c.Name)
            .Select(c => new ClientResponse(
                c.Id,
                c.Name,
                c.Email,
                c.Phone,
                c.Address,
                c.TaxId,
                c.Notes,
                c.Quotes.Count,
                c.Quotes.Sum(q => q.TotalAmount),
                c.CreatedAt
            ))
            .ToListAsync();
    }

    public async Task<ClientResponse?> UpdateAsync(string userId, Guid id, UpdateClientRequest request)
    {
        var client = await _db.Clients.FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);
        if (client == null) return null;

        if (request.Name != null) client.Name = request.Name;
        if (request.Email != null) client.Email = request.Email;
        if (request.Phone != null) client.Phone = request.Phone;
        if (request.Address != null) client.Address = request.Address;
        if (request.TaxId != null) client.TaxId = request.TaxId;
        if (request.Notes != null) client.Notes = request.Notes;

        await _db.SaveChangesAsync();
        return await GetByIdAsync(userId, id);
    }

    public async Task<bool> DeleteAsync(string userId, Guid id)
    {
        var client = await _db.Clients.FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);
        if (client == null) return false;
        _db.Clients.Remove(client);
        await _db.SaveChangesAsync();
        return true;
    }

    private static ClientResponse MapToResponse(Client c, int quotesCount, decimal totalAmount) => new(
        c.Id, c.Name, c.Email, c.Phone, c.Address, c.TaxId, c.Notes,
        quotesCount, totalAmount, c.CreatedAt
    );
}
