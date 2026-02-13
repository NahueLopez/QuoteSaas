using SaasPresupuesto.Application.DTOs.Clients;

namespace SaasPresupuesto.Application.Interfaces;

public interface IClientService
{
    Task<ClientResponse> CreateAsync(string userId, CreateClientRequest request);
    Task<ClientResponse?> GetByIdAsync(string userId, Guid id);
    Task<List<ClientResponse>> GetAllAsync(string userId);
    Task<ClientResponse?> UpdateAsync(string userId, Guid id, UpdateClientRequest request);
    Task<bool> DeleteAsync(string userId, Guid id);
}
