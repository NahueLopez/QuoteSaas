namespace SaasPresupuesto.Domain.Entities;

/// <summary>
/// A single line item within a quote.
/// </summary>
public class QuoteItem : BaseEntity
{
    public string Description { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal TaxRate { get; set; }   // Percentage: 0, 10.5, 21, 27
    public decimal Subtotal { get; set; }
    public decimal TaxAmount { get; set; }
    public decimal Total { get; set; }
    public int SortOrder { get; set; }

    // Parent
    public Guid QuoteId { get; set; }
    public Quote Quote { get; set; } = null!;
}
