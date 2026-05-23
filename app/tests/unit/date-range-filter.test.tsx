import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';

import { DateRangeFilter } from '@/app/components/date-range-filter';

expect.extend(toHaveNoViolations);

describe('DateRangeFilter', () => {
  it('applies custom range through keyboard interaction', async () => {
    const user = userEvent.setup();
    const onApply = jest.fn();

    render(
      <DateRangeFilter
        value={{ start: '2026-01-01', end: '2026-12-31' }}
        onApply={onApply}
        onReset={jest.fn()}
      />
    );

    await user.clear(screen.getByLabelText('Start date'));
    await user.type(screen.getByLabelText('Start date'), '2026-02-01');
    await user.clear(screen.getByLabelText('End date'));
    await user.type(screen.getByLabelText('End date'), '2026-02-28');

    const applyButton = screen.getByRole('button', { name: 'Apply range' });
    applyButton.focus();
    await user.keyboard('{Enter}');

    expect(onApply).toHaveBeenCalledWith({ start: '2026-02-01', end: '2026-02-28' });
  });

  it('has no baseline a11y violations', async () => {
    const { container } = render(
      <DateRangeFilter
        value={{ start: '2026-01-01', end: '2026-12-31' }}
        onApply={jest.fn()}
        onReset={jest.fn()}
      />
    );

    const result = await axe(container);
    expect(result).toHaveNoViolations();
  });
});
