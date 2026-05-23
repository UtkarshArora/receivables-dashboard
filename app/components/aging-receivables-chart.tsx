'use client';

import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

import { ChartCard } from '@/app/components/chart-card';
import { formatCurrency } from '@/app/lib/utils';
import type { AgingBucket } from '@/app/lib/types';

ChartJS.register(ArcElement, Tooltip, Legend);

export function AgingReceivablesChart({ buckets }: { buckets: AgingBucket[] }) {
  return (
    <ChartCard
      title="Aging receivables"
      description="Outstanding amounts by invoice age"
      caption="Doughnut chart that groups unpaid invoices by aging bucket."
      chart={
        <Doughnut
          aria-label="Aging receivables chart"
          role="img"
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'bottom'
              }
            }
          }}
          data={{
            labels: buckets.map((bucket) => bucket.label),
            datasets: [
              {
                data: buckets.map((bucket) => bucket.amount),
                backgroundColor: ['#4d8cab', '#2d8bba', '#f4a259', '#e76f51', '#d1495b']
              }
            ]
          }}
          height={280}
        />
      }
      table={
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">Aging receivables breakdown table</caption>
          <thead>
            <tr className="border-b border-border text-left text-muted">
              <th scope="col" className="py-2 pr-2">
                Bucket
              </th>
              <th scope="col" className="py-2 pr-2">
                Invoices
              </th>
              <th scope="col" className="py-2">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {buckets.map((bucket) => (
              <tr key={bucket.key} className="border-b border-border">
                <th scope="row" className="py-2 pr-2 text-left font-medium text-text">
                  {bucket.label}
                </th>
                <td className="py-2 pr-2 text-text">{bucket.invoiceCount}</td>
                <td className="py-2 text-text">{formatCurrency(bucket.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    />
  );
}
