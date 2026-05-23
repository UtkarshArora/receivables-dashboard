'use client';

import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Tooltip } from 'chart.js';
import { Bar } from 'react-chartjs-2';

import { ChartCard } from '@/app/components/chart-card';
import type { PaymentCyclePoint } from '@/app/lib/types';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export function PaymentCycleChart({ points }: { points: PaymentCyclePoint[] }) {
  return (
    <ChartCard
      title="Payment-cycle performance"
      description="Average days-to-pay by client"
      caption="Bar chart highlighting slowest-paying clients to prioritize collection follow-ups."
      chart={
        <Bar
          aria-label="Payment cycle chart"
          role="img"
          options={{
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            scales: {
              x: {
                ticks: {
                  callback: (value) => `${value} days`
                }
              }
            }
          }}
          data={{
            labels: points.map((point) => point.client),
            datasets: [
              {
                label: 'Average days to pay',
                data: points.map((point) => point.averageDaysToPay),
                backgroundColor: '#245f73'
              }
            ]
          }}
          height={320}
        />
      }
      table={
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">Average days to pay by client</caption>
          <thead>
            <tr className="border-b border-border text-left text-muted">
              <th scope="col" className="py-2 pr-2">
                Client
              </th>
              <th scope="col" className="py-2">
                Average days to pay
              </th>
            </tr>
          </thead>
          <tbody>
            {points.map((point) => (
              <tr key={point.client} className="border-b border-border">
                <th scope="row" className="py-2 pr-2 text-left font-medium text-text">
                  {point.client}
                </th>
                <td className="py-2 text-text">{point.averageDaysToPay}</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    />
  );
}
