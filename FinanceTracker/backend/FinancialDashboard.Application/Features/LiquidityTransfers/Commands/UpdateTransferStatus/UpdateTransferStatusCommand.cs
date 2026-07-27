using System;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Domain.Enums;
using MediatR;

namespace FinancialDashboard.Application.Features.LiquidityTransfers.Commands.UpdateTransferStatus
{
    public record UpdateTransferStatusCommand(
        Guid Id,
        TransferStatus Status
    ) : IRequest<Result<bool>>;
}
