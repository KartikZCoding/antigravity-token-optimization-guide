using System;
using FinancialDashboard.Domain.Enums;

namespace FinancialDashboard.Domain.Entities
{
    public class LiquidityTransfer : BaseEntity
    {
        public WalletType SourceWallet { get; set; }
        public WalletType DestinationWallet { get; set; }
        public decimal Amount { get; set; }
        public TransferStatus Status { get; set; }
        public string Notes { get; set; } = string.Empty;
        public Guid UserId { get; set; }
    }
}
