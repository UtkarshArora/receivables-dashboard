import { DashboardShell } from '@/app/components/dashboard-shell';
import { invoices } from '@/app/data/invoices';

export default function Page() {
  return <DashboardShell initialInvoices={invoices} />;
}
