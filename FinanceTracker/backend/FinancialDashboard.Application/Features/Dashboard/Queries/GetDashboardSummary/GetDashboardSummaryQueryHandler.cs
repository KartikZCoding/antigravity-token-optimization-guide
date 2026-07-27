using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using FinancialDashboard.Application.Interfaces;
using FinancialDashboard.Domain.Enums;
using MediatR;

namespace FinancialDashboard.Application.Features.Dashboard.Queries.GetDashboardSummary
{
    public class GetDashboardSummaryQueryHandler : IRequestHandler<GetDashboardSummaryQuery, Result<DashboardSummaryDto>>
    {
        private readonly ITransactionRepository _transactionRepository;

        public GetDashboardSummaryQueryHandler(ITransactionRepository transactionRepository)
        {
            _transactionRepository = transactionRepository;
        }

        public Task<Result<DashboardSummaryDto>> Handle(GetDashboardSummaryQuery request, CancellationToken cancellationToken)
        {
            var userTransactions = _transactionRepository.GetQueryable().Where(t => t.UserId == request.UserId);

            var onlineIncome = userTransactions.Where(t => t.WalletType == WalletType.Online && t.Type == TransactionType.Income).Sum(t => t.Amount);
            var onlineExpenses = userTransactions.Where(t => t.WalletType == WalletType.Online && t.Type == TransactionType.Expense).Sum(t => t.Amount);
            var offlineIncome = userTransactions.Where(t => t.WalletType == WalletType.Offline && t.Type == TransactionType.Income).Sum(t => t.Amount);
            var offlineExpenses = userTransactions.Where(t => t.WalletType == WalletType.Offline && t.Type == TransactionType.Expense).Sum(t => t.Amount);

            var totalIncome = onlineIncome + offlineIncome;
            var totalExpenses = onlineExpenses + offlineExpenses;
            var onlineWalletBalance = onlineIncome - onlineExpenses;
            var offlineWalletBalance = offlineIncome - offlineExpenses;
            var netWorth = onlineWalletBalance + offlineWalletBalance;

            var recentTransactions = userTransactions
                .OrderByDescending(t => t.CreatedAt)
                .Take(5)
                .Select(t => new TransactionDto
                {
                    Id = t.Id,
                    Amount = t.Amount,
                    Description = t.Description,
                    Type = t.Type,
                    WalletType = t.WalletType,
                    UserId = t.UserId,
                    CreatedAt = t.CreatedAt
                })
                .ToList();

            var dto = new DashboardSummaryDto
            {
                TotalIncome = totalIncome,
                TotalExpenses = totalExpenses,
                OnlineWalletBalance = onlineWalletBalance,
                OfflineWalletBalance = offlineWalletBalance,
                NetWorth = netWorth,
                RecentTransactions = recentTransactions
            };

            return Task.FromResult(Result<DashboardSummaryDto>.Success(dto));
        }
    }
}
