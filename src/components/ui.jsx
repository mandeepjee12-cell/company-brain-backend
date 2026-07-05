import React from 'react';

export function Severity({ level }) {
  const map = {
    critical: { label: 'Critical', dot: 'bg-risk-critical', text: 'text-risk-critical' },
    high: { label: 'High', dot: 'bg-risk-high', text: 'text-risk-high' },
    medium: { label: 'Medium', dot: 'bg-risk-medium', text: 'text-risk-medium' },
    low: { label: 'Low', dot: 'bg-cyan', text: 'text-cyan' },
  };
  const s = map[level] || map.low;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11px] font-mono uppercase tracking-wide ${s.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

export function ConfidenceMeter({ value }) {
  if (value === null || value === undefined) return null;
  return (
    <div className="flex items-center gap-2">
      <div className="h-1 w-20 overflow-hidden rounded-full bg-line">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan to-gold"
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="font-mono text-xs text-muted">{value}%</span>
    </div>
  );
}

export function Card({ className = '', children, ...rest }) {
  return (
    <div className={`rounded-2xl border border-line bg-raised shadow-card ${className}`} {...rest}>
      {children}
    </div>
  );
}

export function EvidenceTags({ files }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-muted">
      {files.map((f) => (
        <span key={f} className="rounded border border-line bg-ink/60 px-1.5 py-0.5">
          {f}
        </span>
      ))}
    </div>
  );
}

export function PrimaryButton({ children, className = '', ...rest }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-sm font-semibold text-ink transition hover:brightness-110 active:brightness-95 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function GhostButton({ children, className = '', ...rest }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-medium text-parchment transition hover:border-muted hover:bg-white/5 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function SectionHeading({ eyebrow, title, action }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{eyebrow}</p>}
        <h2 className="font-display text-xl text-parchment">{title}</h2>
      </div>
      {action}
    </div>
  );
}
