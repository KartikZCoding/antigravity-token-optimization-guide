---
name: api-endpoint
description: >
  Use this skill when the user asks to create an API endpoint, controller action, 
  HTTP route, or REST operation. Triggers on: "new endpoint", "add API", "POST endpoint", 
  "GET endpoint", "controller", "REST", "add route", "API for".
---

# API Endpoint Skill

## Goal
Create a complete, validated ASP.NET Web API endpoint following Clean Architecture.

## Controller Template
```csharp
[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class TransactionsController : ControllerBase
{
    private readonly ISender _mediator;

    public TransactionsController(ISender mediator)
    {
        _mediator = mediator;
    }

    /// <summary>Creates a new transaction.</summary>
    [HttpPost]
    [ProducesResponseType(typeof(TransactionDto), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<TransactionDto>> Create(
        CreateTransactionCommand command,
        CancellationToken cancellationToken)
    {
        Result<TransactionDto> result = await _mediator.Send(command, cancellationToken);
        return result.IsSuccess
            ? CreatedAtAction(nameof(GetById), new { id = result.Value.Id }, result.Value)
            : BadRequest(result.Error);
    }

    /// <summary>Gets a transaction by ID.</summary>
    [HttpGet("{id:guid}")]
    [ProducesResponseType(typeof(TransactionDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TransactionDto>> GetById(
        Guid id,
        CancellationToken cancellationToken)
    {
        Result<TransactionDto> result = await _mediator.Send(
            new GetTransactionByIdQuery(id), cancellationToken);
        return result.IsSuccess ? Ok(result.Value) : NotFound();
    }
}
```

## Standard Routes for This Project
| Feature | Method | Route |
|---|---|---|
| Transactions | POST | /api/transactions |
| Transactions | GET | /api/transactions |
| Transactions | GET | /api/transactions/{id} |
| Transactions | PUT | /api/transactions/{id} |
| Transactions | DELETE | /api/transactions/{id} |
| Liquidity Transfers | POST | /api/liquidity-transfers |
| Liquidity Transfers | GET | /api/liquidity-transfers |
| Liquidity Transfers | PATCH | /api/liquidity-transfers/{id}/complete |
| Liquidity Transfers | PATCH | /api/liquidity-transfers/{id}/cancel |
| Wallet Summary | GET | /api/wallets/summary |
| Dashboard Stats | GET | /api/dashboard/summary |

## Result<T> Pattern
```csharp
// In Application layer
public sealed class Result<T>
{
    public bool IsSuccess { get; }
    public T? Value { get; }
    public string? Error { get; }

    private Result(bool isSuccess, T? value, string? error)
    {
        IsSuccess = isSuccess;
        Value = value;
        Error = error;
    }

    public static Result<T> Success(T value) => new(true, value, null);
    public static Result<T> Failure(string error) => new(false, default, error);
}
```

## Frontend API Function Template
```ts
// /frontend/src/api/transactions.api.ts
import { apiClient } from '@/lib/apiClient'
import type { ITransaction, ICreateTransactionRequest } from '@/types/transaction'

export const createTransaction = async (
  data: ICreateTransactionRequest
): Promise<ITransaction> => {
  const response = await apiClient.post<ITransaction>('/transactions', data)
  return response.data
}

export const getTransactions = async (): Promise<ITransaction[]> => {
  const response = await apiClient.get<ITransaction[]>('/transactions')
  return response.data
}
```

## Constraints
- Every endpoint needs [ProducesResponseType] for all possible status codes.
- Never return raw entity objects — always return DTOs.
- Never catch exceptions in controllers — use global exception middleware.
- All routes must be documented with XML summary comments for Swagger.
