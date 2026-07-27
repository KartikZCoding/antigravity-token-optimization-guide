using System;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using FinancialDashboard.Domain.Enums;
using MediatR;

namespace FinancialDashboard.Application.Features.LiquidityTransfers.Commands.CreateLiquidityTransfer
{
    public record CreateLiquidityTransferCommand(
        WalletType SourceWallet,
        WalletType DestinationWallet,
        decimal Amount,
        string Notes,
        Guid UserId
    ) : IRequest<Result<LiquidityTransferDto>>;
}
