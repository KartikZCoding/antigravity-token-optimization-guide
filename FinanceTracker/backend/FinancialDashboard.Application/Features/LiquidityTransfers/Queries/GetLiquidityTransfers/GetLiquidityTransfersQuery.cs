using System;
using System.Collections.Generic;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using MediatR;

namespace FinancialDashboard.Application.Features.LiquidityTransfers.Queries.GetLiquidityTransfers
{
    public record GetLiquidityTransfersQuery(
        Guid? UserId
    ) : IRequest<Result<IEnumerable<LiquidityTransferDto>>>;
}
