import React from 'react';

export default function StatusBadge({ value }) {
  const styles = {
    'Verified': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    'Financed': 'bg-blue-50 text-blue-700 ring-blue-200',
    'Awaiting buyer': 'bg-amber-50 text-amber-700 ring-amber-200',
    'Under review': 'bg-orange-50 text-orange-700 ring-orange-200',
    'Settled': 'bg-slate-100 text-slate-600 ring-slate-200',
    'Rejected': 'bg-rose-50 text-rose-700 ring-rose-200',
    'Disputed': 'bg-purple-50 text-purple-700 ring-purple-200',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${styles[value] || 'bg-slate-50 text-slate-600 ring-slate-200'}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {value}
    </span>
  );
}
