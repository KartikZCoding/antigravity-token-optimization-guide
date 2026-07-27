using FinancialDashboard.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace FinancialDashboard.Infrastructure.Persistence.Configurations
{
    public class LiquidityTransferConfiguration : IEntityTypeConfiguration<LiquidityTransfer>
    {
        public void Configure(EntityTypeBuilder<LiquidityTransfer> builder)
        {
            builder.HasKey(t => t.Id);
            builder.Property(t => t.Amount).HasColumnType("decimal(18,2)");
            builder.HasIndex(t => t.UserId);
        }
    }
}
