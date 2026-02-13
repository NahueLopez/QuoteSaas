namespace SaasPresupuesto.Application.DTOs.Quotes;

public record QuoteItemDto(
    Guid? Id,
    string Description,
    decimal Quantity,
    decimal UnitPrice,
    decimal TaxRate,
    decimal Subtotal,
    decimal TaxAmount,
    decimal Total,
    int SortOrder
);

public record CreateQuoteRequest(
    string QuoteNumber,
    string? ClientName,
    Guid? ClientId,
    string TemplateId,
    string Currency,
    string? Notes,
    DateTime? ValidUntil,
    List<QuoteItemDto> Items
);

public record UpdateQuoteRequest(
    string? QuoteNumber,
    Guid? ClientId,
    string? TemplateId,
    string? Currency,
    string? Notes,
    string? Status,
    DateTime? ValidUntil,
    List<QuoteItemDto>? Items
);

public record QuoteResponse(
    Guid Id,
    string QuoteNumber,
    string Status,
    string TemplateId,
    string Currency,
    string? Notes,
    DateTime? ValidUntil,
    decimal SubtotalAmount,
    decimal TotalTax,
    decimal TotalAmount,
    Guid? PublicToken,
    DateTime? ViewedAt,
    DateTime? AcceptedAt,
    string? ClientName,
    string? ClientEmail,
    Guid? ClientId,
    DateTime CreatedAt,
    DateTime? UpdatedAt,
    List<QuoteItemDto> Items
);

public record QuoteListItemResponse(
    Guid Id,
    string QuoteNumber,
    string Status,
    decimal TotalAmount,
    string Currency,
    string? ClientName,
    DateTime CreatedAt
);
