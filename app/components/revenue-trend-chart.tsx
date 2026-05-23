'use client';

import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip
} from 'chart.js';
import { Line } from 'react-chartjs-2';

import { ChartCard } from '@/app/components/chart-card';
import { formatCurrency } from '@/app/lib/utils';
import type { MonthlyRevenuePoint } from '@/app/lib/types';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

export function RevenueTrendChart({ points }: { points: MonthlyRevenuePoint[] }) {
  const labels = points.map((point) => point.label);
  const values = points.map((point) => point.revenue);

  return (
    <ChartCard
      title="Revenue trend"
      description="Paid invoice totals over time"
      caption="Line chart with monthly paid revenue. Use the data-table toggle for screen-reader optimized output."
      chart={
        <Line
          aria-label="Revenue trend chart"
          role="img"
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                labels: { color: '#4a5565' }
              }
            },
            scales: {
              y: {
                ticks: {
                  callback: (value) => formatCurrency(Number(value))
                }
              }
            }
          }}
          data={{
            labels,
            datasets: [
              {
                label: 'Paid revenue',
                data: values,
                borderColor: '#2d8bba',
                backgroundColor: 'rgba(45, 139, 186, 0.16)',
                fill: true,
                tension: 0.3
              }
            ]
          }}
          height={280}
        />
      }
      table={
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">Revenue trend by month</caption>
          <thead>
            <tr className="border-b border-border text-left text-muted">
              <th scope="col" className="py-2 pr-2">
                Month
              </th>
              <th scope="col" className="py-2">
                Paid revenue
              </th>
            </tr>
          </thead>
          <tbody>
            {points.map((point) => (
              <tr key={point.label} className="border-b border-border">
                <th scope="row" className="py-2 pr-2 text-left font-medium text-text">
                  {point.label}
                </th>
                <td className="py-2 text-text">{formatCurrency(point.revenue)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    />
  );
}
