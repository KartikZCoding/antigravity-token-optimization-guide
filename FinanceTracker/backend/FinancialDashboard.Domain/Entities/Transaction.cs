using System;
using FinancialDashboard.Domain.Enums;

namespace FinancialDashboard.Domain.Entities
{
    public class Transaction : BaseEntity
    {
        public decimal Amount { get; set; }
        public string Description { get; set; } = string.Empty;
        public TransactionType Type { get; set; }
        public WalletType WalletType { get; set; }
        public Guid UserId { get; set; }
    }
}
