using System;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using FinancialDashboard.Domain.Enums;
using MediatR;

namespace FinancialDashboard.Application.Features.Transactions.Commands.CreateTransaction
{
    public record CreateTransactionCommand(
        decimal Amount,
        string Description,
        TransactionType Type,
        WalletType WalletType,
        Guid UserId
    ) : IRequest<Result<TransactionDto>>;
}
