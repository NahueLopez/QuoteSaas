using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using SaasPresupuesto.Domain.Entities;

namespace SaasPresupuesto.Infrastructure.Data;

public class AppDbContext : IdentityDbContext<ApplicationUser>
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Quote> Quotes => Set<Quote>();
    public DbSet<QuoteItem> QuoteItems => Set<QuoteItem>();
    public DbSet<Client> Clients => Set<Client>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        // ─── Quote ─────────────────────────────────────────────────────────
        builder.Entity<Quote>(e =>
        {
            e.HasIndex(q => q.UserId);
            e.HasIndex(q => q.PublicToken).IsUnique().HasFilter("PublicToken IS NOT NULL");
            e.HasIndex(q => q.QuoteNumber);

            e.Property(q => q.SubtotalAmount).HasPrecision(18, 2);
            e.Property(q => q.TotalTax).HasPrecision(18, 2);
            e.Property(q => q.TotalAmount).HasPrecision(18, 2);

            e.HasOne(q => q.User)
                .WithMany(u => u.Quotes)
                .HasForeignKey(q => q.UserId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasOne(q => q.Client)
                .WithMany(c => c.Quotes)
                .HasForeignKey(q => q.ClientId)
                .OnDelete(DeleteBehavior.SetNull);

            e.HasMany(q => q.Items)
                .WithOne(i => i.Quote)
                .HasForeignKey(i => i.QuoteId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // ─── QuoteItem ─────────────────────────────────────────────────────
        builder.Entity<QuoteItem>(e =>
        {
            e.Property(i => i.Quantity).HasPrecision(18, 4);
            e.Property(i => i.UnitPrice).HasPrecision(18, 2);
            e.Property(i => i.TaxRate).HasPrecision(5, 2);
            e.Property(i => i.Subtotal).HasPrecision(18, 2);
            e.Property(i => i.TaxAmount).HasPrecision(18, 2);
            e.Property(i => i.Total).HasPrecision(18, 2);
        });

        // ─── Client ────────────────────────────────────────────────────────
        builder.Entity<Client>(e =>
        {
            e.HasIndex(c => c.UserId);

            e.HasOne(c => c.User)
                .WithMany(u => u.Clients)
                .HasForeignKey(c => c.UserId)
                .OnDelete(DeleteBehavior.Restrict);
        });
    }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        foreach (var entry in ChangeTracker.Entries<BaseEntity>())
        {
            if (entry.State == EntityState.Modified)
                entry.Entity.UpdatedAt = DateTime.UtcNow;
        }
        return base.SaveChangesAsync(cancellationToken);
    }
}
