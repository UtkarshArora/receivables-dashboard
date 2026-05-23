import {
  differenceInCalendarDays,
  eachMonthOfInterval,
  endOfMonth,
  format,
  isWithinInterval,
  parseISO,
  startOfMonth
} from 'date-fns';

import type {
  AgingBucket,
  DashboardMetrics,
  DateRange,
  Invoice,
  MonthlyRevenuePoint,
  PaymentCyclePoint
} from '@/app/lib/types';

export const DEFAULT_RANGE: DateRange = {
  start: '2026-01-01',
  end: '2026-12-31'
};

export function filterInvoicesByRange(invoices: Invoice[], range: DateRange): Invoice[] {
  const start = parseISO(range.start);
  const end = parseISO(range.end);

  return invoices.filter((invoice) =>
    isWithinInterval(parseISO(invoice.issuedDate), {
      start,
      end
    })
  );
}

export function calculateAgingBuckets(
  invoices: Invoice[],
  referenceDate: string = new Date().toISOString().slice(0, 10)
): AgingBucket[] {
  const now = parseISO(referenceDate);

  const initial: AgingBucket[] = [
    { key: 'current', label: 'Current', amount: 0, invoiceCount: 0 },
    { key: 'days_1_30', label: '1-30 days', amount: 0, invoiceCount: 0 },
    { key: 'days_31_60', label: '31-60 days', amount: 0, invoiceCount: 0 },
    { key: 'days_61_90', label: '61-90 days', amount: 0, invoiceCount: 0 },
    { key: 'days_90_plus', label: '90+ days', amount: 0, invoiceCount: 0 }
  ];

  invoices
    .filter((invoice) => invoice.status !== 'paid')
    .forEach((invoice) => {
      const due = parseISO(invoice.dueDate);
      const delta = differenceInCalendarDays(now, due);

      if (delta <= 0) {
        addToBucket(initial[0], invoice.amount);
        return;
      }
      if (delta <= 30) {
        addToBucket(initial[1], invoice.amount);
        return;
      }
      if (delta <= 60) {
        addToBucket(initial[2], invoice.amount);
        return;
      }
      if (delta <= 90) {
        addToBucket(initial[3], invoice.amount);
        return;
      }

      addToBucket(initial[4], invoice.amount);
    });

  return initial;
}

export function getRevenueTrend(invoices: Invoice[], range: DateRange): MonthlyRevenuePoint[] {
  const start = startOfMonth(parseISO(range.start));
  const end = endOfMonth(parseISO(range.end));

  const months = eachMonthOfInterval({ start, end });

  return months.map((monthDate) => {
    const label = format(monthDate, 'MMM');

    const revenue = invoices
      .filter((invoice) => invoice.paidDate)
      .filter((invoice) => {
        const paid = parseISO(invoice.paidDate as string);
        return paid.getFullYear() === monthDate.getFullYear() && paid.getMonth() === monthDate.getMonth();
      })
      .reduce((sum, invoice) => sum + invoice.amount, 0);

    return { label, revenue };
  });
}

export function getPaymentCycleByClient(invoices: Invoice[]): PaymentCyclePoint[] {
  const paidInvoices = invoices.filter((invoice) => invoice.paidDate);

  const grouped = paidInvoices.reduce<Record<string, number[]>>((acc, invoice) => {
    const issued = parseISO(invoice.issuedDate);
    const paid = parseISO(invoice.paidDate as string);
    const days = differenceInCalendarDays(paid, issued);

    acc[invoice.client] ??= [];
    acc[invoice.client].push(days);
    return acc;
  }, {});

  return Object.entries(grouped)
    .map(([client, values]) => ({
      client,
      averageDaysToPay: Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
    }))
    .sort((a, b) => b.averageDaysToPay - a.averageDaysToPay);
}

export function calculateMetrics(invoices: Invoice[]): DashboardMetrics {
  const unpaid = invoices.filter((invoice) => invoice.status !== 'paid');
  const overdue = invoices.filter((invoice) => invoice.status === 'overdue');

  const totalOutstanding = unpaid.reduce((sum, invoice) => sum + invoice.amount, 0);
  const overdueAmount = overdue.reduce((sum, invoice) => sum + invoice.amount, 0);

  const paymentCycles = getPaymentCycleByClient(invoices);
  const averageDaysToPay = paymentCycles.length
    ? Math.round(
        paymentCycles.reduce((sum, entry) => sum + entry.averageDaysToPay, 0) / paymentCycles.length
      )
    : 0;

  const totalInvoiced = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);
  const paidTotal = invoices
    .filter((invoice) => invoice.status === 'paid')
    .reduce((sum, invoice) => sum + invoice.amount, 0);

  const collectionRate = totalInvoiced ? Math.round((paidTotal / totalInvoiced) * 100) : 0;

  return {
    totalOutstanding,
    overdueAmount,
    averageDaysToPay,
    collectionRate
  };
}

function addToBucket(bucket: AgingBucket, amount: number) {
  bucket.amount += amount;
  bucket.invoiceCount += 1;
}
