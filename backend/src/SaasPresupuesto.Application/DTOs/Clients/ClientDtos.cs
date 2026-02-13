namespace SaasPresupuesto.Application.DTOs.Clients;

public record CreateClientRequest(
    string Name,
    string? Email,
    string? Phone,
    string? Address,
    string? TaxId,
    string? Notes
);

public record UpdateClientRequest(
    string? Name,
    string? Email,
    string? Phone,
    string? Address,
    string? TaxId,
    string? Notes
);

public record ClientResponse(
    Guid Id,
    string Name,
    string? Email,
    string? Phone,
    string? Address,
    string? TaxId,
    string? Notes,
    int QuotesCount,
    decimal TotalAmount,
    DateTime CreatedAt
);
