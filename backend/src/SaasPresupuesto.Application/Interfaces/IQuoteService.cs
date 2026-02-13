using SaasPresupuesto.Application.DTOs.Quotes;

namespace SaasPresupuesto.Application.Interfaces;

public interface IQuoteService
{
    Task<QuoteResponse> CreateAsync(string userId, CreateQuoteRequest request);
    Task<QuoteResponse?> GetByIdAsync(string userId, Guid id);
    Task<List<QuoteListItemResponse>> GetAllAsync(string userId);
    Task<QuoteResponse?> UpdateAsync(string userId, Guid id, UpdateQuoteRequest request);
    Task<bool> DeleteAsync(string userId, Guid id);

    // Public link
    Task<Guid> GeneratePublicLinkAsync(string userId, Guid quoteId);
    Task<QuoteResponse?> GetByPublicTokenAsync(Guid token);
    Task<bool> AcceptByTokenAsync(Guid token);
}
