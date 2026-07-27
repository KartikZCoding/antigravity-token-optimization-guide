---
description: Create API Endpoint
---

# Workflow: Create API Endpoint

trigger: /new-endpoint

## Purpose

Scaffold a complete Clean Architecture API endpoint: Domain → Application → Infrastructure → Controller → React hook.

## Steps

### Step 1 — Confirm scope

Ask:

- Entity name? (e.g. Transaction, LiquidityTransfer)
- Operation? (Create / Read / Update / Delete / List)
- Any special business rules for this endpoint?

### Step 2 — Domain layer

If entity doesn't exist:

- Create Entity class in `/backend/FinancialDashboard.Domain/Entities/`
- Properties: Id (Guid), all business fields, CreatedAt, UpdatedAt, IsDeleted
- Add domain validation in constructor (throw DomainException for invalid state)

### Step 3 — Application layer

Create in `/backend/FinancialDashboard.Application/`:

- `Features/{Entity}/{Operation}/`
  - `{Operation}{Entity}Command.cs` or `{Operation}{Entity}Query.cs`
  - `{Operation}{Entity}CommandHandler.cs` or `{Operation}{Entity}QueryHandler.cs`
  - `{Operation}{Entity}Validator.cs` (FluentValidation)
  - `{Entity}Dto.cs` (if not already exists)
- Register handler in DI (MediatR auto-registers via assembly scan)

### Step 4 — Infrastructure layer

- If new entity: create `{Entity}Configuration.cs` in `/Infrastructure/Persistence/Configurations/`
- If new repository needed: implement IRepository interface, add to AppDbContext
- Add EF Core migration: `dotnet ef migrations add Add_{Entity}_{Operation}`

### Step 5 — API layer

Create or update Controller in `/backend/FinancialDashboard.API/Controllers/`:

- Add endpoint method
- Use [HttpGet/Post/Put/Delete] with proper route
- Send MediatR command/query
- Return appropriate ActionResult<T>
- Add [ProducesResponseType] attributes

### Step 6 — Frontend

Create in `/frontend/src/`:

- `api/{entity}.api.ts` — axios function for this endpoint
- `hooks/use{Operation}{Entity}.ts` — React Query hook
- If UI needed: component in `components/{Entity}/`

### Step 7 — Verify

- Build backend: `dotnet build`
- Check no compilation errors
- Confirm migration applied: `dotnet ef database update`
- Test endpoint exists: check Swagger at /swagger
