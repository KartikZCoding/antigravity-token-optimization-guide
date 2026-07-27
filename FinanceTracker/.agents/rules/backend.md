---
trigger: always_on
---

# Rules — Backend (ASP.NET Clean Architecture)

## Architecture

- NEVER put business logic in Controllers. Controllers only call Application layer.
- NEVER reference Infrastructure directly from Domain or Application.
- NEVER use EF Core DbContext outside of Infrastructure layer.
- Domain layer has zero external dependencies (no NuGet packages except primitives).
- All database access goes through Repository interfaces defined in Application layer.
- Use Result<T> pattern for all Application service return types — never throw exceptions for business errors.

## C# Code Style

- All classes must be sealed unless designed for inheritance.
- Use record types for DTOs and value objects.
- Use primary constructors where applicable (.NET 8).
- Never use `var` for non-obvious types.
- All public methods must have XML doc comments.
- Never suppress nullable warnings — fix them.

## Database

- NEVER write raw SQL unless explicitly asked. Use EF Core LINQ.
- All migrations must have a descriptive name: `Add_LiquidityTransfer_Table` not `Migration1`.
- Never delete a migration that has been applied to any environment.
- Always add indexes on foreign keys.
- Soft delete only — never hard delete rows (use IsDeleted flag).

## Security

- Never log sensitive data (amounts, account numbers, names) at Debug level.
- All API endpoints require [Authorize] unless explicitly marked [AllowAnonymous].
- Validate all inputs via FluentValidation in Application layer.
- Never expose internal exception messages to API responses.

## Git

- Confirm before staging any file containing connection strings or secrets.
- Never commit appsettings.json with real credentials.
