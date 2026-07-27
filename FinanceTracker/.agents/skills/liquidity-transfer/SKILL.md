---
name: liquidity-transfer
description: >
  Use this skill when the user asks about liquidity, wallet balance, fund tracking, 
  online-to-offline transfer, cash repayment, balance calculation, or anything involving 
  movement between online and offline funds. Triggers on: "liquidity", "transfer", 
  "wallet balance", "online to cash", "cash repayment", "total fund".
---

# Liquidity Transfer Skill

## Goal
Implement correct domain logic for transferring funds between online (digital) and offline (cash) wallets.

## Domain Model

### WalletType enum
```csharp
public enum WalletType
{
    Online = 1,   // digital / bank / UPI
    Offline = 2   // physical cash
}
```

### LiquidityTransfer entity
```csharp
public sealed class LiquidityTransfer : BaseEntity
{
    public WalletType SourceWallet { get; private set; }
    public WalletType DestinationWallet { get; private set; }
    public decimal Amount { get; private set; }
    public TransferStatus Status { get; private set; } // Pending, Completed, Cancelled
    public string? Notes { get; private set; }
    public Guid UserId { get; private set; }
}
```

### Balance Calculation Rules
**CRITICAL: Never store balances as columns. Always calculate dynamically.**

```
OnlineBalance =
  + SUM(income transactions where WalletType = Online)
  - SUM(expense transactions where WalletType = Online)
  - SUM(completed transfers where SourceWallet = Online)
  + SUM(completed transfers where DestinationWallet = Online)

OfflineBalance =
  + SUM(income transactions where WalletType = Offline)
  - SUM(expense transactions where WalletType = Offline)
  - SUM(completed transfers where SourceWallet = Offline)
  + SUM(completed transfers where DestinationWallet = Offline)

TotalFund = OnlineBalance + OfflineBalance
```

### Transfer Scenarios
| Scenario | SourceWallet | DestinationWallet | Effect |
|---|---|---|---|
| Send money via UPI, receive cash back | Online | Offline | Online↓, Offline↑ |
| Deposit cash into bank | Offline | Online | Offline↓, Online↑ |
| Pay friend online, they return cash | Online | Offline | Online↓, Offline↑ |

## Frontend Display

```tsx
// Online balance — blue
<span className="text-blue-600 font-semibold">
  {formatCurrency(onlineBalance)}
</span>

// Offline balance — amber
<span className="text-amber-600 font-semibold">
  {formatCurrency(offlineBalance)}
</span>

// Total fund — show both with a total row
<div className="flex justify-between border-t pt-2 font-bold">
  <span>Total Fund</span>
  <span>{formatCurrency(onlineBalance + offlineBalance)}</span>
</div>
```

## Validation Rules
- Amount must be > 0
- Source and Destination wallet must be different
- Amount cannot exceed current source wallet balance
- Cancelled transfers do not affect balances
- Completed transfers cannot be cancelled

## Constraints
- NEVER hard-code balances — always recalculate from transaction history.
- ALWAYS validate that source balance is sufficient before completing transfer.
- Display pending transfers as "in transit" — not yet affecting balances.
