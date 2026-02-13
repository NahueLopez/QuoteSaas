namespace SaasPresupuesto.Domain.Entities;

/// <summary>
/// A client/customer that can be associated with quotes.
/// Belongs to a specific user (multi-tenant).
/// </summary>
public class Client : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string? Phone { get; set; }
    public string? Address { get; set; }
    public string? TaxId { get; set; }   // CUIT/CUIL in Argentina
    public string? Notes { get; set; }

    // Tenant
    public string UserId { get; set; } = null!;
    public ApplicationUser User { get; set; } = null!;

    // Navigation
    public ICollection<Quote> Quotes { get; set; } = new List<Quote>();
}
