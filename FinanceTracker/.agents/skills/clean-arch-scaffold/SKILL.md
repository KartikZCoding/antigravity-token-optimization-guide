---
name: clean-arch-scaffold
description: >
  Use this skill when the user asks to create a new feature, entity, use case, or 
  domain object following Clean Architecture. Triggers on: "add entity", "create feature", 
  "scaffold", "new use case", "add domain", "create command", "create query".
---

# Clean Architecture Scaffold Skill

## Goal
Generate all 4 layers for a new feature in the correct Clean Architecture pattern for this project.

## Layer Responsibilities
- **Domain**: Entity + DomainException. Zero dependencies.
- **Application**: Command/Query + Handler + Validator + DTO. Depends only on Domain.
- **Infrastructure**: EntityTypeConfiguration + Repository implementation. Depends on Application + Domain.
- **API**: Controller method only. Depends on Application (via MediatR).

## Step-by-Step Instructions

### 1. Domain Entity
File: `/backend/FinancialDashboard.Domain/Entities/{EntityName}.cs`
```csharp
public sealed class {EntityName} : BaseEntity
{
    private {EntityName}() { } // EF Core constructor

    public static {EntityName} Create(/* params */)
    {
        // validate, throw DomainException if invalid
        return new {EntityName} { /* set props */ };
    }

    // properties with private setters
}
```

### 2. Application — Command + Handler
File: `/backend/FinancialDashboard.Application/Features/{EntityName}/{Op}/{Op}{EntityName}Command.cs`
```csharp
public sealed record {Op}{EntityName}Command(/* props */) : IRequest<Result<{EntityName}Dto>>;
```

File: `.../{Op}{EntityName}CommandHandler.cs`
```csharp
public sealed class {Op}{EntityName}CommandHandler : IRequestHandler<...>
{
    // inject repository via constructor
    public async Task<Result<{EntityName}Dto>> Handle(...) { }
}
```

### 3. Application — Validator
File: `.../{Op}{EntityName}Validator.cs`
```csharp
public sealed class {Op}{EntityName}Validator : AbstractValidator<{Op}{EntityName}Command>
{
    public {Op}{EntityName}Validator()
    {
        RuleFor(x => x.Amount).GreaterThan(0).WithMessage("Amount must be positive");
        // add rules
    }
}
```

### 4. Infrastructure — Configuration
File: `/backend/FinancialDashboard.Infrastructure/Persistence/Configurations/{EntityName}Configuration.cs`
```csharp
public sealed class {EntityName}Configuration : IEntityTypeConfiguration<{EntityName}>
{
    public void Configure(EntityTypeBuilder<{EntityName}> builder)
    {
        builder.HasKey(e => e.Id);
        builder.Property(e => e.Amount).HasColumnType("decimal(18,2)");
        // all Fluent API config here
    }
}
```

### 5. API — Controller endpoint
Add to existing or new controller:
```csharp
[HttpPost]
[ProducesResponseType(typeof({EntityName}Dto), StatusCodes.Status201Created)]
[ProducesResponseType(StatusCodes.Status400BadRequest)]
public async Task<ActionResult<{EntityName}Dto>> Create{EntityName}(
    Create{EntityName}Command command)
{
    var result = await _mediator.Send(command);
    return result.IsSuccess ? CreatedAtAction(...) : BadRequest(result.Error);
}
```

## Constraints
- Never skip any layer.
- Never add business logic to the Controller.
- Always use Result<T> return type in handlers.
- Always create the validator — never skip it.
