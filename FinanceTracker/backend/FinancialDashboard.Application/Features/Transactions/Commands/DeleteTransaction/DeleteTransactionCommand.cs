using System;
using FinancialDashboard.Application.Common;
using MediatR;

namespace FinancialDashboard.Application.Features.Transactions.Commands.DeleteTransaction
{
    public record DeleteTransactionCommand(Guid Id) : IRequest<Result<bool>>;
}
