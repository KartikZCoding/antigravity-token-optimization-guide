---
trigger: always_on
---

# Rules — Frontend (React + TypeScript)

## React & TypeScript

- NEVER use `any` type. Use `unknown` and narrow it.
- All components must be functional — no class components.
- Named exports only — no default exports except for lazy-loaded route pages.
- All props must have explicit TypeScript interfaces (prefix with `I`).
- Never mutate state directly — always use setter functions.
- useEffect dependencies array must be complete — no eslint-disable comments.

## Data Fetching

- All API calls go through React Query (useQuery / useMutation).
- Never fetch data inside useEffect directly — always use React Query hooks.
- API base URL comes from environment variable VITE_API_BASE_URL only.
- All React Query keys must be defined in /src/queryKeys.ts — never inline strings.

## Forms

- All forms use React Hook Form + Zod schema validation.
- Never use uncontrolled inputs without React Hook Form.
- Show field-level validation errors immediately on blur.

## Styling

- Tailwind CSS only — no inline styles, no CSS modules, no styled-components.
- Never use arbitrary Tailwind values (e.g. w-[347px]) unless absolutely necessary.
- Use Tailwind's responsive prefixes (sm: md: lg:) — never media queries in JS.

## Financial Display

- ALWAYS display currency amounts using Intl.NumberFormat with currency code.
- Online balance: show with blue accent.
- Offline (cash) balance: show with amber accent.
- Negative values (expenses): show with red accent.
- Never display raw decimal numbers — always format to 2 decimal places.

## Accessibility

- All interactive elements must have aria-label if no visible text.
- Color alone must never be the only differentiator (add icons or labels).
- All images need alt text.
