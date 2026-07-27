---
name: financial-ui-component
description: >
  Use this skill when building React components for the financial dashboard: 
  balance cards, transaction lists, charts, transfer forms, summary widgets.
  Triggers on: "balance card", "transaction list", "dashboard component", 
  "financial chart", "income expense", "summary widget", "create component".
---

# Financial UI Component Skill

## Goal
Build React components that correctly display financial data with proper formatting, colors, and patterns.

## Currency Formatter (always use this)
```ts
// /frontend/src/utils/formatCurrency.ts
export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount)
```

## Color System for Financial Data
```
Online balance  → text-blue-600  dark:text-blue-400   bg-blue-50  dark:bg-blue-950
Offline balance → text-amber-600 dark:text-amber-400  bg-amber-50 dark:bg-amber-950
Income          → text-green-600 dark:text-green-400
Expense         → text-red-600   dark:text-red-400
Total fund      → text-gray-900  dark:text-gray-100
Pending/transit → text-yellow-600 dark:text-yellow-400
```

## Wallet Balance Card Pattern
```tsx
interface IWalletCardProps {
  label: string
  balance: number
  type: 'online' | 'offline' | 'total'
  trend?: number // percentage change
}

export const WalletCard: FC<IWalletCardProps> = ({ label, balance, type, trend }) => {
  const colorMap = {
    online: 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800',
    offline: 'bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800',
    total: 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700',
  }
  const textMap = {
    online: 'text-blue-700 dark:text-blue-300',
    offline: 'text-amber-700 dark:text-amber-300',
    total: 'text-gray-900 dark:text-gray-100',
  }
  return (
    <div className={`rounded-xl border p-4 ${colorMap[type]}`}>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${textMap[type]}`}>
        {formatCurrency(balance)}
      </p>
      {trend !== undefined && (
        <p className={trend >= 0 ? 'text-green-600 text-sm' : 'text-red-600 text-sm'}>
          {trend >= 0 ? '↑' : '↓'} {Math.abs(trend).toFixed(1)}%
        </p>
      )}
    </div>
  )
}
```

## Transaction List Item Pattern
```tsx
export const TransactionItem: FC<ITransactionItemProps> = ({ transaction }) => (
  <div className="flex items-center justify-between py-3 border-b last:border-0">
    <div className="flex items-center gap-3">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center
        ${transaction.type === 'income'
          ? 'bg-green-100 dark:bg-green-900'
          : 'bg-red-100 dark:bg-red-900'}`}>
        {transaction.type === 'income' ? '↑' : '↓'}
      </div>
      <div>
        <p className="font-medium text-sm">{transaction.description}</p>
        <p className="text-xs text-gray-500">
          {new Date(transaction.createdAt).toLocaleDateString('en-IN')}
          {' · '}
          <span className={transaction.walletType === 'Online'
            ? 'text-blue-600' : 'text-amber-600'}>
            {transaction.walletType}
          </span>
        </p>
      </div>
    </div>
    <p className={`font-semibold ${transaction.type === 'income'
      ? 'text-green-600' : 'text-red-600'}`}>
      {transaction.type === 'income' ? '+' : '-'}
      {formatCurrency(transaction.amount)}
    </p>
  </div>
)
```

## Form Pattern (React Hook Form + Zod)
```tsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  amount: z.number({ required_error: 'Amount is required' }).positive('Must be positive'),
  description: z.string().min(1, 'Description is required').max(200),
  walletType: z.enum(['Online', 'Offline']),
})

type FormData = z.infer<typeof schema>

export const TransactionForm: FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })
  // ...
}
```

## Constraints
- Always use formatCurrency() — never raw number display.
- Always handle loading state (skeleton) and error state in data components.
- Never show balance = 0 as empty — show "₹0.00" explicitly.
- Transfer form must show current source wallet balance before user submits.
