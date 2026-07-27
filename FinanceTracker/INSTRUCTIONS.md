# Project Instructions — Financial Dashboard

## Prerequisites

- Node.js 20+
- .NET 8 SDK
- SQL Server (local or Docker)
- Visual Studio 2022 / VS Code / Antigravity IDE

## First-Time Setup

### 1. Clone and open

```bash
git clone <repo-url>
cd financial-dashboard
```

Open root folder in Antigravity IDE.

### 2. Backend setup

```bash
cd backend

# Restore packages
dotnet restore

# Copy and configure appsettings
cp FinancialDashboard.API/appsettings.Example.json FinancialDashboard.API/appsettings.Development.json
# Edit: set your SQL Server connection string

# Apply all migrations
cd FinancialDashboard.Infrastructure
dotnet ef database update --startup-project ../FinancialDashboard.API

# Run API
cd ../FinancialDashboard.API
dotnet run
# API available at: https://localhost:7001
# Swagger UI: https://localhost:7001/swagger
```

### 3. Frontend setup

```bash
cd frontend

# Install dependencies
npm install

# Copy and configure env
cp .env.example .env.local
# Edit: set VITE_API_BASE_URL=https://localhost:7001/api

# Start dev server
npm run dev
# App available at: http://localhost:5173
```

## Daily Development Flow

1. Open Antigravity IDE
2. Use `/new-endpoint` workflow for new API features
3. Use `/new-component` workflow for new UI components
4. Use `/db-migrate` workflow for schema changes
5. Use `/liquidity-transfer` workflow for balance-related features

## Backend Project Structure

```
FinancialDashboard.Domain/
  Entities/           ← Transaction, LiquidityTransfer, User, Wallet
  Enums/              ← WalletType, TransactionType, TransferStatus
  Exceptions/         ← DomainException
  Interfaces/         ← IRepository<T>, IUnitOfWork

FinancialDashboard.Application/
  Features/
    Transactions/     ← Create, Get, List, Update, Delete
    LiquidityTransfers/ ← Create, Complete, Cancel, List
    Dashboard/        ← GetSummary
    Wallets/          ← GetBalance, GetSummary
  Common/
    Behaviors/        ← ValidationBehavior, LoggingBehavior
    Interfaces/       ← ITransactionRepository, ILiquidityTransferRepository
  DTOs/               ← TransactionDto, LiquidityTransferDto, WalletSummaryDto

FinancialDashboard.Infrastructure/
  Persistence/
    AppDbContext.cs
    Configurations/   ← Entity Fluent API configs
    Migrations/       ← EF Core migrations
    Repositories/     ← Repository implementations

FinancialDashboard.API/
  Controllers/        ← TransactionsController, LiquidityTransfersController, etc.
  Middleware/         ← ExceptionHandlingMiddleware, AuthMiddleware
  Extensions/         ← DI registration extensions
  Program.cs
```

## Frontend Project Structure

```
frontend/src/
  api/                ← axios API functions per feature
  components/
    Dashboard/        ← DashboardSummary, BalanceCards
    Transactions/     ← TransactionList, TransactionForm, TransactionItem
    LiquidityTransfer/ ← TransferForm, TransferList, TransferStatusBadge
    Wallets/          ← WalletCard, WalletSummary
    shared/           ← Button, Input, Modal, Badge, Skeleton
  hooks/              ← useTransactions, useLiquidityTransfers, useWalletSummary
  pages/              ← Dashboard, Transactions, Transfers, Settings
  routes/             ← React Router route definitions
  types/              ← TypeScript interfaces
  utils/              ← formatCurrency, formatDate, cn (classnames)
  queryKeys.ts        ← All React Query keys
  lib/
    apiClient.ts      ← Axios instance with interceptors
```

## Key Environment Variables

### Backend (appsettings.Development.json)

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=DESKTOP-Q02S8PS;Database=FinancialDashboard;Trusted_Connection=true;"
  },
  "Jwt": {
    "Secret": "your-secret-key-min-32-chars",
    "Issuer": "FinancialDashboard",
    "Audience": "FinancialDashboardUsers",
    "ExpiryHours": 24
  }
}
```

### Frontend (.env.local)

```
VITE_API_BASE_URL=https://localhost:7001/api
```

## Useful Commands

```bash
# Check TypeScript errors (frontend)
npx tsc --noEmit

# Run frontend build
npm run build

# Check backend build
dotnet build

# List pending migrations
dotnet ef migrations list --startup-project ../FinancialDashboard.API

# Add a migration
dotnet ef migrations add Add_TableName --startup-project ../FinancialDashboard.API
```
