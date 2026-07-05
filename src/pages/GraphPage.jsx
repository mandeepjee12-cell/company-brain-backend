import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { SectionHeading } from '../components/ui.jsx';
import { entities, relations } from '../lib/mockData.js';

const typeColor = {
  person: '#5FE6D3',
  project: '#A78BFA',
  team: '#E5AE3E',
  risk: '#F0525C',
  task: '#4ED8A0',
};

const legend = [
  { type: 'person', label: 'Person' },
  { type: 'project', label: 'Project' },
  { type: 'team', label: 'Team' },
  { type: 'risk', label: 'Risk' },
  { type: 'task', label: 'Task' },
];

export default function GraphPage() {
  const [zoom, setZoom] = useState(1);
  const [selected, setSelected] = useState(null);

  const clampZoom = (v) => Math.min(1.8, Math.max(0.6, v));

  return (
    <div className="mx-auto flex h-full max-w-6xl flex-col px-8 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <SectionHeading eyebrow="Explore" title="Knowledge graph" />
        <div className="flex items-center gap-1.5">
          <button onClick={() => setZoom((z) => clampZoom(z + 0.15))} className="rounded-lg border border-line p-2 text-muted hover:text-parchment">
            <ZoomIn className="h-4 w-4" />
          </button>
          <button onClick={() => setZoom((z) => clampZoom(z - 0.15))} className="rounded-lg border border-line p-2 text-muted hover:text-parchment">
            <ZoomOut className="h-4 w-4" />
          </button>
          <button onClick={() => setZoom(1)} className="rounded-lg border border-line p-2 text-muted hover:text-parchment">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative flex-1 overflow-hidden rounded-2xl border border-line bg-raised">
        <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2">
          {legend.map((l) => (
            <span key={l.type} className="flex items-center gap-1.5 rounded-full border border-line bg-ink/70 px-2.5 py-1 font-mono text-[11px] text-muted">
              <span className="h-2 w-2 rounded-full" style={{ background: typeColor[l.type] }} />
              {l.label}
            </span>
          ))}
        </div>

        <svg viewBox="0 0 620 400" className="h-full w-full" style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}>
          {relations.map((rel, i) => {
            const s = entities.find((n) => n.id === rel.source);
            const t = entities.find((n) => n.id === rel.target);
            if (!s || !t) return null;
            const mx = (s.x + t.x) / 2;
            const my = (s.y + t.y) / 2 - 8;
            return (
              <g key={i} opacity={selected && selected !== s.id && selected !== t.id ? 0.15 : 1}>
                <line x1={s.x} y1={s.y} x2={t.x} y2={t.y} stroke="#3A4257" strokeWidth="1.4" />
                <text x={mx} y={my} textAnchor="middle" className="fill-muted font-mono" fontSize="9">
                  {rel.label}
                </text>
              </g>
            );
          })}

          {entities.map((n) => (
            <g
              key={n.id}
              className="cursor-pointer"
              onClick={() => setSelected(selected === n.id ? null : n.id)}
              opacity={selected && selected !== n.id ? 0.35 : 1}
            >
              <circle cx={n.x} cy={n.y} r={28} fill={typeColor[n.type]} fillOpacity={0.15} stroke={typeColor[n.type]} strokeWidth={selected === n.id ? 2 : 1} />
              <text x={n.x} y={n.y + 4} textAnchor="middle" className="fill-parchment" fontSize="10.5" fontWeight={500}>
                {n.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <p className="mt-3 text-center text-xs text-muted">Click a node to trace its direct connections.</p>
    </div>
  );
}
