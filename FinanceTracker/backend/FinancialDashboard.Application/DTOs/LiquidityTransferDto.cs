using System;
using FinancialDashboard.Domain.Enums;

namespace FinancialDashboard.Application.DTOs
{
    public class LiquidityTransferDto
    {
        public Guid Id { get; set; }
        public WalletType SourceWallet { get; set; }
        public WalletType DestinationWallet { get; set; }
        public decimal Amount { get; set; }
        public TransferStatus Status { get; set; }
        public string Notes { get; set; } = string.Empty;
        public Guid UserId { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}
