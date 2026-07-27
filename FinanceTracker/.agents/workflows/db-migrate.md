---
description: Database Migration
---

# Workflow: Database Migration

trigger: /db-migrate

## Purpose

Safely create and apply an EF Core migration for SQL Server.

## Steps

### Step 1 — Confirm

Ask: What changed that needs a migration?
(New table / New column / Index / Constraint / Rename)

### Step 2 — Review entity changes

Read the affected entity file in `/backend/FinancialDashboard.Domain/Entities/`
Read the affected configuration in `/backend/FinancialDashboard.Infrastructure/Persistence/Configurations/`
Confirm Fluent API config matches the entity.

### Step 3 — Generate migration

Run from `/backend/FinancialDashboard.Infrastructure/`:

```
dotnet ef migrations add {Action}_{Entity} --startup-project ../FinancialDashboard.API
```

Name must follow convention: Add_Transactions_Table, Add_WalletId_To_Transactions

### Step 4 — Review generated SQL

Read the Up() and Down() methods in the new migration file.
Check:

- Correct columns with correct types (decimal(18,2) for money)
- Indexes on FK columns
- No accidental data loss in Down() method

### Step 5 — Apply

```
dotnet ef database update --startup-project ../FinancialDashboard.API
```

### Step 6 — Confirm

Query: `SELECT TOP 1 * FROM __EFMigrationsHistory ORDER BY MigrationId DESC`
Confirm new migration is listed.
