export type InvoiceStatus = 'paid' | 'unpaid' | 'overdue';

export type Invoice = {
  id: string;
  client: string;
  amount: number;
  issuedDate: string;
  dueDate: string;
  paidDate?: string;
  status: InvoiceStatus;
};

export type DateRange = {
  start: string;
  end: string;
};

export type AgingBucketKey = 'current' | 'days_1_30' | 'days_31_60' | 'days_61_90' | 'days_90_plus';

export type AgingBucket = {
  key: AgingBucketKey;
  label: string;
  amount: number;
  invoiceCount: number;
};

export type MonthlyRevenuePoint = {
  label: string;
  revenue: number;
};

export type PaymentCyclePoint = {
  client: string;
  averageDaysToPay: number;
};

export type DashboardMetrics = {
  totalOutstanding: number;
  overdueAmount: number;
  averageDaysToPay: number;
  collectionRate: number;
};
