# FinanceTracker — Financial Dashboard Setup Guide

## Project Description
FinanceTracker is a full-stack finance dashboard scaffold built with .NET 8 Clean Architecture on the backend and React + Vite + TypeScript on the frontend. This repository includes the project structure, API scaffolding, and Antigravity prompt guidance so users can understand the app and reproduce the same step-by-step setup flow.

## What this repo contains
- `backend/` — .NET 8 solution with four projects:
  - `FinancialDashboard.Domain`
  - `FinancialDashboard.Application`
  - `FinancialDashboard.Infrastructure`
  - `FinancialDashboard.API`
- `frontend/` — React + Vite + TypeScript application
- `.agents/` — Antigravity customization files, including rules, workflows, and skills
- `gemini.md` — project identity for Antigravity
- `.antigravityignore` — token optimization ignore list
- `GUIDELINES.md`, `INSTRUCTIONS.md` — project guidelines and instructions

## Backend Overview
The backend follows Clean Architecture principles:
- Domain entities: transactions, liquidity transfers, enums, base entity
- Application layer: repository interfaces, result wrapper, MediatR commands/queries, FluentValidation validators
- Infrastructure layer: EF Core `AppDbContext`, entity configurations, SQL Server support, repositories
- API layer: controllers, Swagger, DI setup, global exception handling

### Core backend features
- Transaction CRUD endpoints
- Liquidity transfer endpoints with validation
- Dashboard summary endpoint for aggregated finance metrics
- EF Core data configurations using decimal(18,2) and indexed foreign keys
- Clean separation of domain, application, infrastructure, and API

## Frontend Overview
The frontend is a Vite-powered React TypeScript app using:
- `@tanstack/react-query`
- `react-hook-form`
- `zod`
- `@hookform/resolvers`
- `axios`
- `react-router-dom`
- `tailwindcss`

### Frontend structure
- `/src/api/` — API wrappers and query mutations
- `/src/components/` — UI components for dashboard, transactions, transfers, and shared layout
- `/src/hooks/` — reusable hooks
- `/src/pages/` — route pages
- `/src/types/` — TypeScript interfaces and enums
- `/src/utils/` — utilities such as currency formatting
- `/src/lib/` — shared client and helper libraries

## Setup Instructions
### Backend
1. Open `backend/FinancialDashboard.slnx` in Visual Studio or run from command line.
2. Update connection string placeholder in `backend/FinancialDashboard.API/appsettings.json`.
3. Run:
   ```bash
   dotnet build backend/FinancialDashboard.API/FinancialDashboard.API.csproj
   ```

### Frontend
1. In the `frontend/` folder, install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Run type checking:
   ```bash
   npm run build
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```

### Local development
- Backend Swagger: `https://localhost:7001/swagger`
- Frontend: `http://localhost:5173`

## Antigravity Prompt Flow
This repository also includes the exact Antigravity prompts used to build the project step-by-step. Copy each prompt exactly into Antigravity to reproduce the setup and remain token-efficient.

### Phase 1 — Project structure and boilerplate
```text
Set up the complete project structure for this Financial Dashboard.

Backend (.NET 8 Clean Architecture):
- Create solution: FinancialDashboard.sln with 4 projects:
  - FinancialDashboard.Domain
  - FinancialDashboard.Application
  - FinancialDashboard.Infrastructure
  - FinancialDashboard.API

- Domain project:
  - BaseEntity class (Id: Guid, CreatedAt, UpdatedAt, IsDeleted)
  - Transaction entity (Id, Amount: decimal, Description: string, Type: enum Income/Expense, WalletType: enum Online/Offline, UserId: Guid, CreatedAt)
  - LiquidityTransfer entity (Id, SourceWallet: WalletType, DestinationWallet: WalletType, Amount: decimal, Status: enum Pending/Completed/Cancelled, Notes: string, UserId: Guid)
  - DomainException class
  - WalletType enum, TransactionType enum, TransferStatus enum

- Application project:
  - Result<T> class (IsSuccess, Value, Error)
  - ITransactionRepository interface
  - ILiquidityTransferRepository interface
  - IUnitOfWork interface
  - MediatR + FluentValidation NuGet packages

- Infrastructure project:
  - AppDbContext with both entities
  - TransactionConfiguration (Fluent API, decimal(18,2) for Amount, index on UserId)
  - LiquidityTransferConfiguration (Fluent API, decimal(18,2) for Amount, index on UserId)
  - TransactionRepository implementing ITransactionRepository
  - LiquidityTransferRepository implementing ILiquidityTransferRepository
  - EF Core SQL Server NuGet package

- API project:
  - Program.cs with DI registrations for MediatR, FluentValidation, EF Core, Swagger
  - Global exception handling middleware
  - TransactionsController (empty, just [ApiController] scaffold)
  - LiquidityTransfersController (empty, just [ApiController] scaffold)
  - appsettings.json with connection string placeholder
  - Swagger enabled

Frontend (React + Vite + TypeScript):
- Create React app in /frontend folder using Vite + TypeScript template
- Install: @tanstack/react-query, react-hook-form, zod, @hookform/resolvers, axios, react-router-dom, tailwindcss
- Configure Tailwind CSS
- Create folder structure:
  /src/api/
  /src/components/Dashboard/
  /src/components/Transactions/
  /src/components/LiquidityTransfer/
  /src/components/shared/
  /src/hooks/
  /src/pages/
  /src/types/
  /src/utils/
  /src/lib/
- Create apiClient.ts with axios instance using VITE_API_BASE_URL
- Create queryKeys.ts with keys: TRANSACTIONS, LIQUIDITY_TRANSFERS, WALLET_SUMMARY, DASHBOARD
- Create formatCurrency.ts utility using Intl.NumberFormat for INR
- Create .env.example with VITE_API_BASE_URL=https://localhost:7001/api

Do NOT add business logic yet. Structure and boilerplate only.
After completing, run dotnet build and npx tsc --noEmit to confirm zero errors.
```

### Phase 2 — Step 1: Transaction CRUD
```text
/new-endpoint

Create full CRUD for Transactions:
- POST /api/transactions (CreateTransactionCommand + Validator)
- GET /api/transactions?userId={userId}&type={type}&wallet={wallet} (GetTransactionsQuery)
- GET /api/transactions/{id} (GetTransactionByIdQuery)
- DELETE /api/transactions/{id} (DeleteTransactionCommand)

Each with MediatR handler, FluentValidation, and Result<T> pattern.
Wire up in TransactionsController.
Run dotnet build → 0 errors before finishing.
```

### Phase 2 — Step 2: Liquidity Transfer API
```text
/new-endpoint

Create LiquidityTransfer feature:
- POST /api/liquidity-transfers (CreateLiquidityTransferCommand)
- GET /api/liquidity-transfers?userId={userId} (GetLiquidityTransfersQuery)
- PATCH /api/liquidity-transfers/{id}/status (UpdateTransferStatusCommand)

Business rule: SourceWallet cannot equal DestinationWallet (enforce in validator).
Wire up in LiquidityTransfersController.
Run dotnet build → 0 errors before finishing.
```

### Phase 2 — Step 3: Dashboard Summary Endpoint
```text
/new-endpoint

Create GET /api/dashboard/summary?userId={userId}

Returns a DashboardSummaryDto with:
- TotalIncome (sum of all Income transactions for user)
- TotalExpenses (sum of all Expense transactions for user)
- OnlineWalletBalance (Online Income minus Online Expenses)
- OfflineWalletBalance (Offline Income minus Offline Expenses)
- NetWorth (OnlineWalletBalance + OfflineWalletBalance)
- RecentTransactions (last 5, ordered by CreatedAt desc)

Create GetDashboardSummaryQuery + Handler using ITransactionRepository.
Add DashboardController with GET /api/dashboard/summary.
Run dotnet build → 0 errors before finishing.
```

### Phase 2 — Step 4: Database Migration
```text
/db-migrate

Do the following in order inside FinancialDashboard.Infrastructure:
1. Ensure connection string in appsettings.json is set to:
   "Server=(localdb)\\mssqllocaldb;Database=FinancialDashboard;Trusted_Connection=True;"
2. Run: dotnet ef migrations add InitialCreate --project FinancialDashboard.Infrastructure --startup-project FinancialDashboard.API
3. Run: dotnet ef database update --project FinancialDashboard.Infrastructure --startup-project FinancialDashboard.API
4. Confirm Migrations folder exists with InitialCreate files.
Report success or any errors clearly.
```

### Phase 3 — Step 5: Frontend API Layer + Types
```text
/new-component

Create the complete TypeScript types and API layer:

In /src/types/index.ts create:
- TransactionType enum: Income | Expense
- WalletType enum: Online | Offline
- TransferStatus enum: Pending | Completed | Cancelled
- Transaction interface (id, amount, description, type, walletType, userId, createdAt)
- CreateTransactionDto (amount, description, type, walletType, userId)
- LiquidityTransfer interface (id, sourceWallet, destinationWallet, amount, status, notes, userId, createdAt)
- CreateLiquidityTransferDto (sourceWallet, destinationWallet, amount, notes, userId)
- DashboardSummary interface (totalIncome, totalExpenses, onlineWalletBalance, offlineWalletBalance, netWorth, recentTransactions)

In /src/api/transactions.ts:
- getTransactions(userId, type?, wallet?) → useQuery wrapper
- createTransaction(dto) → useMutation wrapper
- deleteTransaction(id) → useMutation wrapper

In /src/api/liquidityTransfers.ts:
- getLiquidityTransfers(userId) → useQuery wrapper
- createLiquidityTransfer(dto) → useMutation wrapper
- updateTransferStatus(id, status) → useMutation wrapper

In /src/api/dashboard.ts:
- getDashboardSummary(userId) → useQuery wrapper

Run npx tsc --noEmit → 0 errors before finishing.
```

### Phase 3 — Step 6: Dashboard Page UI
```text
/new-component

Build /src/pages/DashboardPage.tsx:

Summary cards row (5 cards with Tailwind):
- Total Income (green)
- Total Expenses (red)
- Online Balance (blue)
- Offline Balance (purple)
- Net Worth (large, prominent, dark)

Each card shows:
- Label, formatted INR value using formatCurrency utility
- Loading skeleton (animate-pulse) while fetching
- Error message if fetch fails

Recent Transactions section below cards:
- Table with columns: Date, Description, Type badge, Wallet badge, Amount
- Income = green amount, Expense = red amount
- Empty state message if no transactions

Use useQuery with queryKeys.DASHBOARD, hardcode userId as
"00000000-0000-0000-0000-000000000001" for now.
Run npx tsc --noEmit → 0 errors before finishing.
```

### Phase 3 — Step 7: Transactions Page
```text
/new-component

Build Transactions feature:

/src/pages/TransactionsPage.tsx:
- Filter bar: dropdown for TransactionType (All/Income/Expense) and WalletType (All/Online/Offline)
- "Add Transaction" button opens AddTransactionModal
- Shows TransactionList below

/src/components/Transactions/TransactionList.tsx:
- Table: Date, Description, Type badge, Wallet badge, Amount, Delete button
- Loading skeleton, empty state

/src/components/Transactions/AddTransactionModal.tsx:
- react-hook-form + zod schema
- Fields: Amount (number), Description (text), Type (select), WalletType (select)
- On submit: call createTransaction mutation
- On success: close modal + invalidate queryKeys.TRANSACTIONS and queryKeys.DASHBOARD
- Validation: amount > 0, description required

Run npx tsc --noEmit → 0 errors before finishing.
```

### Phase 3 — Step 8: Liquidity Transfer Page
```text
/new-component

Build LiquidityTransfer feature:

/src/pages/LiquidityTransferPage.tsx:
- "New Transfer" button opens TransferForm modal
- Shows TransferList below

/src/components/LiquidityTransfer/TransferForm.tsx:
- react-hook-form + zod schema
- Fields: SourceWallet (select), DestinationWallet (select), Amount (number), Notes (textarea)
- Zod validation: sourceWallet !== destinationWallet (custom refine), amount > 0
- On success: invalidate queryKeys.LIQUIDITY_TRANSFERS and queryKeys.DASHBOARD

/src/components/LiquidityTransfer/TransferList.tsx:
- Table: Date, From → To (wallet arrows), Amount, Status badge, Update Status button
- Status badge colors: Pending=yellow, Completed=green, Cancelled=red

Run npx tsc --noEmit → 0 errors before finishing.
```

### Phase 3 — Step 9: Routing + Layout (Final)
```text
/new-component

Set up routing and layout:

/src/components/shared/Layout.tsx:
- Left sidebar (fixed, dark bg)
- Nav links: Dashboard (/), Transactions (/transactions), Transfers (/transfers)
- Active link highlighted
- App title "FinanceDash" at top of sidebar
- Main content area to the right

Update /src/App.tsx:
- Wrap all routes in <QueryClientProvider>
- Use <Layout> wrapper around all routes
- Routes: / → DashboardPage, /transactions → TransactionsPage, /transfers → LiquidityTransferPage
- Add react-router-dom <BrowserRouter>

Update /src/main.tsx if needed for providers.
Run npx tsc --noEmit → 0 errors before finishing.
```

### Final QA
```text
Final QA check:

1. Run dotnet build → must show 0 errors, 0 warnings
2. Run npx tsc --noEmit → must show 0 errors
3. Run the frontend: npm run dev — confirm it loads at localhost:5173
4. Run the backend: dotnet run --project FinancialDashboard.API — confirm Swagger loads at https://localhost:7001/swagger
5. Fix any issues found in steps 1-4 before reporting done.
```

## Notes for contributors
- This README is designed to be both a project overview and an execution guide for Antigravity users.
- If you want to reproduce the same prompt-based development flow, use the exact phase prompts above in Antigravity.
- The repository already includes `.agents/` customizations for rules, workflows, and skills to support token-efficient AI development.

## License
This project is intended as a guided boilerplate and prompt reference. Feel free to adapt it for your own financial dashboard experiments.
