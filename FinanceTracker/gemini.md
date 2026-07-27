# Financial Dashboard — Project Identity

## Project
Personal Finance Dashboard tracking income, expenses, and liquidity movement between online (digital) and offline (cash) funds.

## Core Concept
Liquidity transfer: money moves between online and offline states.
Example: send money online → receive repayment in cash → both balances must stay accurate.

## Tech Stack
- Frontend: React 18, TypeScript, Tailwind CSS, React Query, React Hook Form, Zod
- Backend: ASP.NET Web API (.NET 8), C#
- Database: SQL Server (via EF Core)
- Architecture: Clean Architecture (Domain → Application → Infrastructure → API)

## Project Structure
```
/frontend          → React app
/backend
  /FinancialDashboard.Domain          → Entities, value objects, interfaces
  /FinancialDashboard.Application     → Use cases, DTOs, interfaces
  /FinancialDashboard.Infrastructure  → EF Core, repositories, SQL Server
  /FinancialDashboard.API             → Controllers, middleware, DI
```

## Key References (read only when needed)
- Domain entities: /backend/FinancialDashboard.Domain/Entities/
- EF DbContext: /backend/FinancialDashboard.Infrastructure/Persistence/AppDbContext.cs
- API Controllers: /backend/FinancialDashboard.API/Controllers/
- React components: /frontend/src/components/
- API hooks: /frontend/src/hooks/
- Route definitions: /frontend/src/routes/

## Naming Conventions
- C# classes: PascalCase
- C# methods: PascalCase
- React components: PascalCase
- React hooks: camelCase prefixed with `use`
- TypeScript interfaces: prefixed with `I` (e.g. ITransaction)
- SQL tables: PascalCase, plural (e.g. Transactions)
- API routes: kebab-case (e.g. /api/liquidity-transfers)

## Core Domain Terms
- Transaction: any income or expense event
- LiquidityTransfer: movement of funds between online ↔ offline
- Wallet: represents either online balance or offline (cash) balance
- Fund: total of online + offline balance
