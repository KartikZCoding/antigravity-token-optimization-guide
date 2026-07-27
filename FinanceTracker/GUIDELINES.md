# Project Guidelines — Financial Dashboard

## Architecture Decisions

### Why Clean Architecture?
- Domain layer has zero external dependencies → easy to unit test business logic.
- Swapping SQL Server for another DB only requires changes in Infrastructure.
- Business rules (balance calculation, transfer validation) live in one place.
- Controllers stay thin → easier to maintain as the app grows.

### Why Result<T> instead of exceptions?
- Exceptions for flow control are slow and unclear.
- Result<T> makes error handling explicit and visible at the call site.
- Forces callers to handle both success and failure paths.

### Why never store balances as columns?
- Balances calculated from transaction history are always accurate.
- A stored balance can get out of sync due to bugs or direct DB edits.
- Recalculation is slightly slower but guarantees correctness.
- Use database views or indexed queries if performance is an issue.

### Why soft delete only?
- Financial data must never be permanently deleted for audit purposes.
- Deleted transactions can be restored if deleted by mistake.
- Regulatory compliance: financial records must be preserved.

---

## Feature Development Guidelines

### Adding a new Transaction Category
1. Add to `TransactionCategory` enum in Domain.
2. Add migration to update any lookup tables.
3. Update `CreateTransactionValidator` if category requires special rules.
4. Update frontend category selector component.

### Adding a new Wallet Type
- Currently: Online and Offline only.
- If a new type is needed (e.g. Investment), update `WalletType` enum.
- Update balance calculation logic in `WalletBalanceService`.
- Update all frontend color/label maps for the new type.
- Add migration to ensure existing data is not affected.

### Adding a new Dashboard Widget
1. Create query in `Application/Features/Dashboard/`.
2. Add endpoint in `DashboardController`.
3. Create React Query hook `useDashboard{WidgetName}`.
4. Create component in `components/Dashboard/`.
5. Add to Dashboard page layout.

---

## Code Quality Standards

### Backend
- All handlers must have at least one unit test.
- All validators must have unit tests covering valid and invalid inputs.
- API integration tests for all controller endpoints.
- No method should exceed 30 lines — extract if longer.
- Cyclomatic complexity must stay below 10 per method.

### Frontend
- All components with logic must have a test file.
- React Query hooks must handle loading, error, and empty states.
- No component file should exceed 150 lines — split into smaller components.
- All forms must show validation errors before submit.

---

## Security Guidelines
- JWT tokens expire after 24 hours.
- Refresh tokens stored in HTTP-only cookies — not localStorage.
- All financial endpoints require authentication.
- Users can only access their own data — enforce UserId filter in every query.
- Log all transfer completions at Info level for audit trail.
- Never log amounts or descriptions at Debug level.

---

## Performance Guidelines
- Paginate all list endpoints — default page size 20, max 100.
- Use AsNoTracking() for all read queries.
- Add React Query staleTime: 30 seconds for summary/balance data.
- Use React.memo() for transaction list items (re-render sensitive).
- Debounce search/filter inputs by 300ms.
- Use database indexes on UserId + CreatedAt for all list queries.

---

## Liquidity Transfer Specific Guidelines
- A transfer must go through: Pending → Completed (or Cancelled).
- Once Completed, a transfer cannot be modified — only a new reverse transfer can fix errors.
- Pending transfers are visible in the UI but do NOT affect displayed balances.
- Completed transfers immediately affect both wallet balances.
- Always show the user both wallet balances before they initiate a transfer.
- Transfer notes are optional but encouraged — helps with audit/recall.
