'use client';

import { useMemo, useRef, useState } from 'react';

import { AgingReceivablesChart } from '@/app/components/aging-receivables-chart';
import { DateRangeFilter } from '@/app/components/date-range-filter';
import { KpiCards } from '@/app/components/kpi-cards';
import { PaymentCycleChart } from '@/app/components/payment-cycle-chart';
import { RevenueTrendChart } from '@/app/components/revenue-trend-chart';
import { ThemeToggle } from '@/app/components/theme-toggle';
import { DEFAULT_RANGE, calculateAgingBuckets, calculateMetrics, filterInvoicesByRange, getPaymentCycleByClient, getRevenueTrend } from '@/app/lib/receivables';
import type { DateRange, Invoice } from '@/app/lib/types';

export function DashboardShell({ initialInvoices }: { initialInvoices: Invoice[] }) {
  const [range, setRange] = useState<DateRange>(DEFAULT_RANGE);
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);

  const filtered = useMemo(() => filterInvoicesByRange(initialInvoices, range), [initialInvoices, range]);
  const metrics = useMemo(() => calculateMetrics(filtered), [filtered]);
  const aging = useMemo(() => calculateAgingBuckets(filtered), [filtered]);
  const trend = useMemo(() => getRevenueTrend(filtered, range), [filtered, range]);
  const paymentCycle = useMemo(() => getPaymentCycleByClient(filtered), [filtered]);

  const focusResults = () => {
    resultsHeadingRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-app-bg text-text">
      <a
        href="#dashboard-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-token focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
      >
        Skip to dashboard content
      </a>

      <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-widest text-muted">Cash Flow & Receivables Dashboard</p>
          <h1 className="text-2xl font-semibold sm:text-3xl">Prevent cash surprises before they hit payroll.</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Visualize revenue trends, receivables aging, and payment cycles with WCAG 2.1 AA-focused interactions.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <main id="dashboard-content" className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-10 sm:px-6 lg:px-8">
        <DateRangeFilter
          value={range}
          onApply={(next) => {
            setRange(next);
            requestAnimationFrame(focusResults);
          }}
          onReset={() => {
            setRange(DEFAULT_RANGE);
            requestAnimationFrame(focusResults);
          }}
        />

        <section aria-live="polite" aria-atomic="true" className="sr-only">
          Showing {filtered.length} invoices from {range.start} to {range.end}.
        </section>

        <h2
          ref={resultsHeadingRef}
          tabIndex={-1}
          className="rounded-token border border-border bg-surface px-4 py-3 text-lg font-semibold shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Results for {range.start} to {range.end}
        </h2>

        <KpiCards metrics={metrics} />

        <div className="grid gap-4 xl:grid-cols-2">
          <RevenueTrendChart points={trend} />
          <AgingReceivablesChart buckets={aging} />
        </div>

        <PaymentCycleChart points={paymentCycle} />
      </main>
    </div>
  );
}
