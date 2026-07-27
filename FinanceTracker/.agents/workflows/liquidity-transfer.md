---
description: Liquidity Transfer Feature
---

# Workflow: Liquidity Transfer Feature

trigger: /liquidity-transfer

## Purpose

Implement or modify the core liquidity transfer feature — moving funds between online ↔ offline wallets.

## Business Logic Reminder

A LiquidityTransfer has:

- SourceWalletType: Online | Offline
- DestinationWalletType: Online | Offline
- Amount: decimal
- Direction: OnlineToOffline | OfflineToOnline
- Status: Pending | Completed | Cancelled
- Notes: optional string

When a transfer is Completed:

- Source wallet balance decreases
- Destination wallet balance increases
- Total Fund balance stays the same

## Steps

### Step 1 — Domain check

Read `/backend/FinancialDashboard.Domain/Entities/LiquidityTransfer.cs`
Confirm: does CreateTransfer() static factory method exist with proper validation?

### Step 2 — Application check

Read `/backend/FinancialDashboard.Application/Features/LiquidityTransfers/`
Confirm: CreateLiquidityTransferCommand, CompleteLiquidityTransferCommand handlers exist.

### Step 3 — Balance recalculation

After any transfer status change, trigger WalletBalanceRecalculationService:

- Recalculate OnlineBalance = sum of all completed online income - online expenses - OnlineToOffline transfers + OfflineToOnline transfers
- Recalculate OfflineBalance = sum of all completed offline income - offline expenses + OnlineToOffline transfers - OfflineToOnline transfers
- Never manually adjust balance fields — always recalculate from source transactions.

### Step 4 — Frontend

- Transfer form: `/frontend/src/components/LiquidityTransfer/TransferForm.tsx`
- Shows: source wallet (with current balance), destination wallet, amount, notes
- Validates: amount cannot exceed source wallet balance
- On submit: calls POST /api/liquidity-transfers
- On success: invalidate React Query keys for wallets and transactions

### Step 5 — Verify

- Create a transfer online→offline
- Confirm online balance decreased
- Confirm offline balance increased
- Confirm total Fund balance unchanged
