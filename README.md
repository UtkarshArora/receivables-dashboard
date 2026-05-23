# Cash Flow & Receivables Dashboard

A production-polished dashboard for freelancers and SMBs to track unpaid invoices, receivables risk, and payment cycle health.

## Stack

- Next.js App Router
- Chart.js + `react-chartjs-2`
- TailwindCSS tokenized design system
- Dark mode via class strategy
- Jest + React Testing Library unit/component tests
- Playwright visual regression + axe smoke check

## Core features

- Revenue trend chart (paid invoice totals)
- Aging receivables breakdown
- Payment-cycle chart by client
- Date range filter with preset and custom ranges
- Fully responsive layout

## Accessibility (WCAG 2.1 AA-focused)

- Keyboard navigable controls with visible focus rings
- Skip link and focus management after filtering
- ARIA for interactive chart/table toggle controls
- `aria-live` updates for filtered result counts
- Data-table alternatives for each chart (screen-reader fallback)
- Automated a11y checks with `jest-axe` and `@axe-core/playwright`

## Design-system notes

- Centralized design tokens in `app/globals.css` (`@theme`): colors, radius, shadow
- Light/dark theme parity using CSS variables
- Consistent component primitives (surface, border, spacing, focus ring)

## Testing

```bash
npm run test
npm run test:visual
```

Unit/component coverage includes:

- Aging-bucket logic
- Payment-cycle + KPI logic
- Date range filter behavior and accessibility baseline

## Run locally

```bash
npm install
npm run dev
```

## Resume signal

Audited to WCAG 2.1 AA with axe; component-tested dashboard widgets and receivables logic with Jest and React Testing Library.
