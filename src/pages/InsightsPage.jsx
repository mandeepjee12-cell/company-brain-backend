import React, { useMemo, useState } from 'react';
import { Search, AlertTriangle, Lightbulb, HelpCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading, Card, Severity, ConfidenceMeter, EvidenceTags } from '../components/ui.jsx';
import { insightFeed } from '../lib/mockData.js';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'risk', label: 'Risks' },
  { id: 'opportunity', label: 'Opportunities' },
  { id: 'gap', label: 'Gaps' },
];

const typeIcon = { risk: AlertTriangle, opportunity: Lightbulb, gap: HelpCircle };

export default function InsightsPage() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return insightFeed.filter((i) => {
      if (filter !== 'all' && i.type !== filter) return false;
      if (query && !i.title.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [filter, query]);

  return (
    <div className="mx-auto max-w-5xl px-8 py-10">
      <SectionHeading eyebrow="Everything the brain has found" title="Insights" />

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex gap-1.5 rounded-lg border border-line bg-raised p-1">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                filter === f.id ? 'bg-white/10 text-parchment' : 'text-muted hover:text-parchment'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative ml-auto">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search insights"
            className="w-56 rounded-lg border border-line bg-raised py-2 pl-9 pr-3 text-sm text-parchment placeholder:text-muted/60 focus:border-cyan"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((insight) => {
          const Icon = typeIcon[insight.type];
          return (
            <Card key={insight.id} className="p-5">
              <div className="flex flex-wrap items-start gap-4">
                <Icon className={`mt-1 h-4 w-4 shrink-0 ${insight.type === 'risk' ? 'text-risk-critical' : insight.type === 'opportunity' ? 'text-success' : 'text-gold'}`} />
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base text-parchment">{insight.title}</h3>
                    {insight.type !== 'gap' && <Severity level={insight.severity} />}
                  </div>
                  <p className="mb-2 text-sm text-muted">{insight.description}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <EvidenceTags files={insight.evidence} />
                    <span className="font-mono text-[11px] text-muted">{insight.date}</span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  {insight.confidence ? (
                    <ConfidenceMeter value={insight.confidence} />
                  ) : (
                    <Link to="/action" className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline">
                      <Sparkles className="h-3.5 w-3.5" /> Fix this
                    </Link>
                  )}
                </div>
              </div>
            </Card>
          );
        })}

        {filtered.length === 0 && (
          <div className="py-16 text-center text-muted">
            <p className="font-display text-lg text-parchment">Nothing matches</p>
            <p className="text-sm">Try a different filter or search term.</p>
          </div>
        )}
      </div>
    </div>
  );
}
