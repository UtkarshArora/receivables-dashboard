import { render, screen } from '@testing-library/react';

import { KpiCards } from '@/app/components/kpi-cards';

describe('KpiCards', () => {
  it('renders all key metrics with readable values', () => {
    render(
      <KpiCards
        metrics={{
          totalOutstanding: 8500,
          overdueAmount: 2900,
          averageDaysToPay: 27,
          collectionRate: 64
        }}
      />
    );

    expect(screen.getByText('Outstanding receivables')).toBeInTheDocument();
    expect(screen.getByText('$8,500')).toBeInTheDocument();
    expect(screen.getByText('Overdue amount')).toBeInTheDocument();
    expect(screen.getByText('27 days')).toBeInTheDocument();
    expect(screen.getByText('64%')).toBeInTheDocument();
  });
});
