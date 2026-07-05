import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, GitBranch, Lightbulb, AlertTriangle, ChevronRight, Sparkles } from 'lucide-react';
import { useApp } from '../lib/AppContext.jsx';
import { Card, Severity, ConfidenceMeter, EvidenceTags, SectionHeading } from '../components/ui.jsx';
import { stats, risks, opportunities, gaps } from '../lib/mockData.js';

const statCards = [
  { key: 'documents', label: 'Documents', icon: FileText, tone: 'text-cyan', delta: stats.documentsDelta },
  { key: 'entities', label: 'Entities', icon: GitBranch, tone: 'text-violet', delta: stats.entitiesDelta },
  { key: 'insights', label: 'Insights', icon: Lightbulb, tone: 'text-gold', delta: stats.insightsDelta },
  { key: 'risks', label: 'Open risks', icon: AlertTriangle, tone: 'text-risk-critical', delta: stats.risksDelta },
];

export default function DashboardPage() {
  const { user } = useApp();

  return (
    <div className="mx-auto max-w-6xl px-8 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Dashboard</p>
          <h1 className="font-display text-2xl text-parchment">
            Good to see you, {user?.name || 'there'}.
          </h1>
        </div>
        <span className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-muted">
          Last synced 2 minutes ago
        </span>
      </div>

      <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map(({ key, label, icon: Icon, tone, delta }) => (
          <Card key={key} className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs uppercase tracking-wide text-muted">{label}</span>
              <Icon className={`h-4 w-4 ${tone}`} strokeWidth={1.75} />
            </div>
            <p className="font-display text-3xl text-parchment">{stats[key]}</p>
            <p className="mt-1 font-mono text-[11px] text-success">{delta}</p>
          </Card>
        ))}
      </div>

      <div className="mb-10">
        <SectionHeading
          eyebrow="Needs attention"
          title={`Active risks (${risks.length})`}
          action={
            <Link to="/insights" className="flex items-center gap-1 text-sm text-cyan hover:underline">
              View all <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="space-y-3">
          {risks.map((r) => (
            <Card key={r.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <Severity level={r.severity} />
                  </div>
                  <h3 className="mb-2 font-display text-lg text-parchment">{r.title}</h3>
                  <ul className="mb-3 space-y-1">
                    {r.trail.map((t, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-line" />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <EvidenceTags files={r.evidence} />
                </div>
                <div className="shrink-0 text-right">
                  <ConfidenceMeter value={r.confidence} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="mb-10 grid gap-6 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Worth pursuing" title={`Opportunities (${opportunities.length})`} />
          <div className="space-y-3">
            {opportunities.map((o) => (
              <Card key={o.id} className="p-4">
                <p className="mb-2 text-sm font-medium text-parchment">{o.title}</p>
                <div className="flex items-center justify-between">
                  <EvidenceTags files={o.evidence} />
                  <ConfidenceMeter value={o.confidence} />
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="Missing" title={`Knowledge gaps (${gaps.length})`} />
          <div className="space-y-3">
            {gaps.map((g) => (
              <Card key={g.id} className="p-4">
                <p className="mb-1 text-sm font-medium text-parchment">{g.title}</p>
                <p className="mb-3 text-xs text-muted">{g.detail}</p>
                <Link
                  to="/action"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline"
                >
                  <Sparkles className="h-3.5 w-3.5" /> Generate the fix
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Card className="p-6">
        <SectionHeading
          eyebrow="Preview"
          title="Knowledge graph"
          action={
            <Link to="/graph" className="flex items-center gap-1 text-sm text-cyan hover:underline">
              Open full graph <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-ink/60 p-6 font-mono text-sm text-muted">
          <span className="rounded-full border border-line px-3 py-1 text-parchment">Rahul</span>
          <span>manages →</span>
          <span className="rounded-full border border-line px-3 py-1 text-parchment">Project Alpha</span>
          <span>blocked by →</span>
          <span className="rounded-full border border-risk-high/40 bg-risk-high/10 px-3 py-1 text-risk-high">App Crashes</span>
        </div>
      </Card>
    </div>
  );
}
