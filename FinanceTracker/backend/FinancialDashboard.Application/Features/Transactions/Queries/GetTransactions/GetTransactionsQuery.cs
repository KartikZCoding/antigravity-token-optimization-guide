using System;
using System.Collections.Generic;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using FinancialDashboard.Domain.Enums;
using MediatR;

namespace FinancialDashboard.Application.Features.Transactions.Queries.GetTransactions
{
    public record GetTransactionsQuery(
        Guid? UserId,
        TransactionType? Type,
        WalletType? WalletType
    ) : IRequest<Result<IEnumerable<TransactionDto>>>;
}
