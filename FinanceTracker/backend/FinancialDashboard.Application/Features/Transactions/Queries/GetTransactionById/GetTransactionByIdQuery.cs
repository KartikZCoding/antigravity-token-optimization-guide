using System;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using MediatR;

namespace FinancialDashboard.Application.Features.Transactions.Queries.GetTransactionById
{
    public record GetTransactionByIdQuery(Guid Id) : IRequest<Result<TransactionDto>>;
}
