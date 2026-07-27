---
name: db-migration
description: >
  Use this skill when the user asks to create, run, review, or fix a database migration.
  Triggers on: "migration", "add column", "new table", "database schema", 
  "ef core", "dotnet ef", "update database", "add index".
---

# Database Migration Skill

## Goal
Safely generate and apply EF Core migrations for SQL Server in this Clean Architecture project.

## Commands (run from /backend/FinancialDashboard.Infrastructure/)

### Add migration
```bash
dotnet ef migrations add {Name} \
  --startup-project ../FinancialDashboard.API \
  --output-dir Persistence/Migrations
```

### Apply migration
```bash
dotnet ef database update \
  --startup-project ../FinancialDashboard.API
```

### Rollback last migration (if not applied to DB)
```bash
dotnet ef migrations remove \
  --startup-project ../FinancialDashboard.API
```

### View pending migrations
```bash
dotnet ef migrations list \
  --startup-project ../FinancialDashboard.API
```

## EntityTypeConfiguration Template
```csharp
public sealed class TransactionConfiguration : IEntityTypeConfiguration<Transaction>
{
    public void Configure(EntityTypeBuilder<Transaction> builder)
    {
        builder.HasKey(t => t.Id);

        builder.Property(t => t.Amount)
            .HasColumnType("decimal(18,2)")
            .IsRequired();

        builder.Property(t => t.WalletType)
            .HasConversion<int>()
            .IsRequired();

        builder.Property(t => t.Description)
            .HasMaxLength(200)
            .IsRequired();

        builder.Property(t => t.IsDeleted)
            .HasDefaultValue(false)
            .IsRequired();

        // Always index FK and query columns
        builder.HasIndex(t => t.UserId);
        builder.HasIndex(t => new { t.UserId, t.CreatedAt });

        builder.HasOne<User>()
            .WithMany()
            .HasForeignKey(t => t.UserId)
            .HasConstraintName("FK_Transactions_Users")
            .OnDelete(DeleteBehavior.Restrict);
    }
}
```

## Money Column Rules
- Use `decimal(18,2)` ALWAYS for amounts.
- Never use `float`, `real`, or `money` SQL types for financial values.
- Store amounts in the base currency unit (rupees, not paise).

## Migration Checklist
Before applying any migration, verify:
- [ ] All money columns are `decimal(18,2)`
- [ ] All FK columns have an index
- [ ] IsDeleted column has `HasDefaultValue(false)`
- [ ] Down() method correctly reverses Up() method
- [ ] No accidental DropTable in Down() for existing tables
- [ ] Migration name follows convention: Add_{Entity}_{Detail}

## Constraints
- NEVER run `dotnet ef database update` without reviewing the migration SQL first.
- NEVER delete a migration file that has been applied to any database.
- NEVER use float for financial columns.
- Always run from Infrastructure project with --startup-project pointing to API.
