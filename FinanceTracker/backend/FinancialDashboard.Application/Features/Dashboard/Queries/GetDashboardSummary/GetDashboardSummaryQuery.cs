using System;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using MediatR;

namespace FinancialDashboard.Application.Features.Dashboard.Queries.GetDashboardSummary
{
    public record GetDashboardSummaryQuery(Guid UserId) : IRequest<Result<DashboardSummaryDto>>;
}
