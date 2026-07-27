---
trigger: always_on
---

# Rules — Database (SQL Server + EF Core)

## Table Design

- All tables have: Id (uniqueidentifier PK), CreatedAt, UpdatedAt, IsDeleted.
- All money columns: decimal(18,2) — never float or money type.
- Wallet type stored as enum int column with a comment explaining values.
- All foreign keys have explicit constraint names: FK*{Table}*{ReferencedTable}.

## EF Core

- Use Fluent API in EntityTypeConfiguration classes — never data annotations on domain entities.
- Each entity gets its own IEntityTypeConfiguration<T> file in Infrastructure.
- Never call SaveChanges() inside a loop.
- Use AsNoTracking() for all read-only queries.

## Migrations

- Run `dotnet ef migrations add <Name>` from Infrastructure project only.
- Name format: {Action}\_{Entity} e.g. Add_Transactions_Table, Add_WalletId_To_Transactions.
- Always review generated migration SQL before applying.
- Never manually edit a migration that has been applied.

## Indexing

- Index all FK columns.
- Index columns used in WHERE clauses across the codebase (UserId, WalletType, CreatedAt).
- Composite index on (UserId, CreatedAt DESC) for transaction list queries.
