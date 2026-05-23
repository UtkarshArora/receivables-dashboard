'use client';

import { useId, useState } from 'react';

export function ChartCard({
  title,
  description,
  chart,
  table,
  caption
}: {
  title: string;
  description: string;
  chart: React.ReactNode;
  table: React.ReactNode;
  caption: string;
}) {
  const [showTable, setShowTable] = useState(false);
  const regionId = useId();

  return (
    <section className="rounded-token border border-border bg-surface p-4 shadow-soft" aria-labelledby={`${regionId}-title`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id={`${regionId}-title`} className="text-lg font-semibold text-text">
            {title}
          </h2>
          <p className="text-sm text-muted">{description}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowTable((current) => !current)}
          aria-expanded={showTable}
          aria-controls={`${regionId}-fallback`}
          className="rounded-token border border-border px-3 py-2 text-sm font-medium text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {showTable ? 'Show chart' : 'Show data table'}
        </button>
      </div>

      <p className="mt-3 text-xs text-muted">{caption}</p>

      <div className="mt-3">{showTable ? <div id={`${regionId}-fallback`}>{table}</div> : chart}</div>
    </section>
  );
}
