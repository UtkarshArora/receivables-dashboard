'use client';

import { useMemo, useState } from 'react';

import type { DateRange } from '@/app/lib/types';

type Preset = 'last_30' | 'last_90' | 'ytd' | 'custom';

const PRESET_LABELS: Record<Preset, string> = {
  last_30: 'Last 30 days',
  last_90: 'Last 90 days',
  ytd: 'Year to date',
  custom: 'Custom range'
};

function getPresetRange(preset: Exclude<Preset, 'custom'>): DateRange {
  const end = new Date();
  const start = new Date(end);

  if (preset === 'last_30') start.setDate(end.getDate() - 30);
  if (preset === 'last_90') start.setDate(end.getDate() - 90);
  if (preset === 'ytd') {
    start.setMonth(0);
    start.setDate(1);
  }

  return {
    start: start.toISOString().slice(0, 10),
    end: end.toISOString().slice(0, 10)
  };
}

export function DateRangeFilter({
  value,
  onApply,
  onReset
}: {
  value: DateRange;
  onApply: (next: DateRange) => void;
  onReset: () => void;
}) {
  const [preset, setPreset] = useState<Preset>('ytd');
  const [draft, setDraft] = useState<DateRange>(value);

  const disabled = useMemo(() => !draft.start || !draft.end || draft.start > draft.end, [draft]);

  const handlePreset = (nextPreset: Preset) => {
    setPreset(nextPreset);

    if (nextPreset !== 'custom') {
      const nextRange = getPresetRange(nextPreset);
      setDraft(nextRange);
      onApply(nextRange);
    }
  };

  return (
    <section
      className="rounded-token border border-border bg-surface p-4 shadow-soft"
      aria-labelledby="date-filter-title"
    >
      <h2 id="date-filter-title" className="text-base font-semibold text-text">
        Date range filter
      </h2>

      <div role="radiogroup" aria-label="Date range presets" className="mt-3 flex flex-wrap gap-2">
        {(Object.keys(PRESET_LABELS) as Preset[]).map((item) => (
          <button
            key={item}
            type="button"
            role="radio"
            aria-checked={preset === item}
            className="rounded-token border border-border px-3 py-2 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => handlePreset(item)}
          >
            {PRESET_LABELS[item]}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm text-muted">
          Start date
          <input
            type="date"
            value={draft.start}
            onChange={(event) => {
              setPreset('custom');
              setDraft((current) => ({ ...current, start: event.target.value }));
            }}
            className="mt-1 w-full rounded-token border border-border bg-surface px-3 py-2 text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>

        <label className="text-sm text-muted">
          End date
          <input
            type="date"
            value={draft.end}
            onChange={(event) => {
              setPreset('custom');
              setDraft((current) => ({ ...current, end: event.target.value }));
            }}
            className="mt-1 w-full rounded-token border border-border bg-surface px-3 py-2 text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onApply(draft)}
          disabled={disabled}
          className="rounded-token bg-accent px-4 py-2 text-sm font-medium text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
        >
          Apply range
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-token border border-border px-4 py-2 text-sm font-medium text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Reset
        </button>
      </div>

      {disabled ? <p className="mt-2 text-sm text-alert">Start date must be before end date.</p> : null}
    </section>
  );
}
