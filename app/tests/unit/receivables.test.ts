import { calculateAgingBuckets, calculateMetrics, getPaymentCycleByClient } from '@/app/lib/receivables';
import type { Invoice } from '@/app/lib/types';

const sample: Invoice[] = [
  {
    id: 'A',
    client: 'Client A',
    amount: 1000,
    issuedDate: '2026-01-01',
    dueDate: '2026-01-15',
    status: 'unpaid'
  },
  {
    id: 'B',
    client: 'Client B',
    amount: 2000,
    issuedDate: '2026-01-01',
    dueDate: '2026-02-20',
    status: 'overdue'
  },
  {
    id: 'C',
    client: 'Client A',
    amount: 3000,
    issuedDate: '2026-01-01',
    dueDate: '2026-01-31',
    paidDate: '2026-01-21',
    status: 'paid'
  }
];

describe('receivables logic', () => {
  it('groups outstanding invoices into aging buckets', () => {
    const buckets = calculateAgingBuckets(sample, '2026-03-01');

    expect(buckets.find((b) => b.key === 'days_31_60')?.amount).toBe(1000);
    expect(buckets.find((b) => b.key === 'days_31_60')?.invoiceCount).toBe(1);
    expect(buckets.find((b) => b.key === 'days_1_30')?.amount).toBe(2000);
  });

  it('calculates payment-cycle average by client', () => {
    const cycles = getPaymentCycleByClient(sample);
    expect(cycles[0].client).toBe('Client A');
    expect(cycles[0].averageDaysToPay).toBe(20);
  });

  it('calculates top-level metrics', () => {
    const metrics = calculateMetrics(sample);

    expect(metrics.totalOutstanding).toBe(3000);
    expect(metrics.overdueAmount).toBe(2000);
    expect(metrics.collectionRate).toBe(50);
  });
});
