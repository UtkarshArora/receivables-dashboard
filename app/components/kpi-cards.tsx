import { formatCurrency } from '@/app/lib/utils';
import type { DashboardMetrics } from '@/app/lib/types';

export function KpiCards({ metrics }: { metrics: DashboardMetrics }) {
  const cards = [
    { title: 'Outstanding receivables', value: formatCurrency(metrics.totalOutstanding) },
    { title: 'Overdue amount', value: formatCurrency(metrics.overdueAmount) },
    { title: 'Average days to pay', value: `${metrics.averageDaysToPay} days` },
    { title: 'Collection rate', value: `${metrics.collectionRate}%` }
  ];

  return (
    <section aria-labelledby="kpi-title">
      <h2 id="kpi-title" className="sr-only">
        Key performance indicators
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <article key={card.title} className="rounded-token border border-border bg-surface p-4 shadow-soft">
            <p className="text-sm text-muted">{card.title}</p>
            <p className="mt-2 text-2xl font-semibold text-text">{card.value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
