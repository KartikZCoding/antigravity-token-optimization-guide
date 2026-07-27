namespace FinancialDashboard.Domain.Enums
{
    public enum TransactionType
    {
        Income,
        Expense
    }

    public enum WalletType
    {
        Online,
        Offline
    }

    public enum TransferStatus
    {
        Pending,
        Completed,
        Cancelled
    }
}
