---
description: Create React Component
---

# Workflow: Create React Component

trigger: /new-component

## Purpose

Scaffold a production-ready React component with TypeScript, Tailwind, and proper patterns.

## Steps

### Step 1 — Confirm

Ask:

- Component name?
- What does it display or do?
- Does it fetch data (needs React Query hook) or receive props only?
- Which page/section does it belong to?

### Step 2 — Create component file

Path: `/frontend/src/components/{Category}/{ComponentName}.tsx`

Template:

```tsx
import { type FC } from 'react'

interface I{ComponentName}Props {
  // define props here
}

export const {ComponentName}: FC<I{ComponentName}Props> = ({ ...props }) => {
  return (
    <div>
      {/* component content */}
    </div>
  )
}
```

### Step 3 — If data fetching needed

Create hook: `/frontend/src/hooks/use{DataName}.ts`

```ts
import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@/queryKeys'
import { get{DataName} } from '@/api/{entity}.api'

export const use{DataName} = () => {
  return useQuery({
    queryKey: QUERY_KEYS.{ENTITY},
    queryFn: get{DataName},
  })
}
```

### Step 4 — Financial display rules

- Currency: `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount)`
- Online balance wrapper: `className="text-blue-600 dark:text-blue-400"`
- Offline balance wrapper: `className="text-amber-600 dark:text-amber-400"`
- Negative/expense: `className="text-red-600 dark:text-red-400"`
- Positive/income: `className="text-green-600 dark:text-green-400"`

### Step 5 — Export

Add export to `/frontend/src/components/{Category}/index.ts`

### Step 6 — Verify

- No TypeScript errors: `npx tsc --noEmit`
- Component renders without console errors
