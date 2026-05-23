import type { Invoice } from '@/app/lib/types';

export const invoices: Invoice[] = [
  {
    id: 'INV-1001',
    client: 'Northline Studio',
    amount: 3200,
    issuedDate: '2026-01-05',
    dueDate: '2026-02-04',
    paidDate: '2026-01-28',
    status: 'paid'
  },
  {
    id: 'INV-1002',
    client: 'Blue Harbor Dental',
    amount: 1800,
    issuedDate: '2026-01-14',
    dueDate: '2026-02-13',
    status: 'overdue'
  },
  {
    id: 'INV-1003',
    client: 'Peakwell HVAC',
    amount: 2400,
    issuedDate: '2026-02-01',
    dueDate: '2026-03-03',
    paidDate: '2026-03-06',
    status: 'paid'
  },
  {
    id: 'INV-1004',
    client: 'Morning Oak Law',
    amount: 4100,
    issuedDate: '2026-02-18',
    dueDate: '2026-03-20',
    status: 'unpaid'
  },
  {
    id: 'INV-1005',
    client: 'Crestwave Logistics',
    amount: 2900,
    issuedDate: '2026-03-02',
    dueDate: '2026-04-01',
    status: 'overdue'
  },
  {
    id: 'INV-1006',
    client: 'Brookfield Events',
    amount: 1500,
    issuedDate: '2026-03-19',
    dueDate: '2026-04-18',
    paidDate: '2026-04-10',
    status: 'paid'
  },
  {
    id: 'INV-1007',
    client: 'Greenline Fitness',
    amount: 3650,
    issuedDate: '2026-04-06',
    dueDate: '2026-05-06',
    status: 'unpaid'
  },
  {
    id: 'INV-1008',
    client: 'Lighthouse Bakery',
    amount: 1200,
    issuedDate: '2026-04-20',
    dueDate: '2026-05-20',
    paidDate: '2026-05-16',
    status: 'paid'
  },
  {
    id: 'INV-1009',
    client: 'Northline Studio',
    amount: 3350,
    issuedDate: '2026-05-03',
    dueDate: '2026-06-02',
    status: 'unpaid'
  },
  {
    id: 'INV-1010',
    client: 'Blue Harbor Dental',
    amount: 2100,
    issuedDate: '2026-05-12',
    dueDate: '2026-06-11',
    status: 'unpaid'
  }
];
