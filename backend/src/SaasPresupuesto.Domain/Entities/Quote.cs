using SaasPresupuesto.Domain.Enums;

namespace SaasPresupuesto.Domain.Entities;

/// <summary>
/// A budget/quote document with line items, totals, and status tracking.
/// </summary>
public class Quote : BaseEntity
{
    public string QuoteNumber { get; set; } = string.Empty;
    public QuoteStatus Status { get; set; } = QuoteStatus.Draft;
    public string TemplateId { get; set; } = "modern";
    public string Currency { get; set; } = "USD";
    public string? Notes { get; set; }
    public DateTime? ValidUntil { get; set; }

    // Calculated totals (denormalized for performance)
    public decimal SubtotalAmount { get; set; }
    public decimal TotalTax { get; set; }
    public decimal TotalAmount { get; set; }

    // Public link support
    public Guid? PublicToken { get; set; }
    public DateTime? ViewedAt { get; set; }
    public DateTime? AcceptedAt { get; set; }

    // Tenant (user who owns this quote)
    public string UserId { get; set; } = null!;
    public ApplicationUser User { get; set; } = null!;

    // Client (optional — anonymous quotes won't have one)
    public Guid? ClientId { get; set; }
    public Client? Client { get; set; }

    // Navigation
    public ICollection<QuoteItem> Items { get; set; } = new List<QuoteItem>();
}
