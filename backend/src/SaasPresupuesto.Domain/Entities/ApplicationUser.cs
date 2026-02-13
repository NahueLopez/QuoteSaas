using Microsoft.AspNetCore.Identity;

namespace SaasPresupuesto.Domain.Entities;

/// <summary>
/// Extended Identity user with business profile fields.
/// </summary>
public class ApplicationUser : IdentityUser
{
    public string FullName { get; set; } = string.Empty;
    public string? CompanyName { get; set; }
    public string? CompanyLogo { get; set; }
    public string? CompanyAddress { get; set; }
    public string? CompanyWebsite { get; set; }
    public string? PrimaryColor { get; set; } = "#6366f1";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    public ICollection<Quote> Quotes { get; set; } = new List<Quote>();
    public ICollection<Client> Clients { get; set; } = new List<Client>();
}
