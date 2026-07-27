using System.Collections.Generic;

namespace FinancialDashboard.Application.DTOs
{
    public class DashboardSummaryDto
    {
        public decimal TotalIncome { get; set; }
        public decimal TotalExpenses { get; set; }
        public decimal OnlineWalletBalance { get; set; }
        public decimal OfflineWalletBalance { get; set; }
        public decimal NetWorth { get; set; }
        public List<TransactionDto> RecentTransactions { get; set; } = new();
    }
}
