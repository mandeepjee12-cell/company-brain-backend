import React, { useState } from 'react';
import { FileText, BarChart3, PenTool, BookOpenCheck, Download, CheckCircle2, Loader2 } from 'lucide-react';
import { SectionHeading, Card } from '../components/ui.jsx';
import { actionTemplates } from '../lib/mockData.js';

const icons = { onboarding: FileText, report: BarChart3, summary: PenTool, sop: BookOpenCheck };

export default function ActionPage() {
  const [runningId, setRunningId] = useState(null);
  const [history, setHistory] = useState([
    { id: 1, label: 'Onboarding guide — Backend developer', time: '14:30' },
    { id: 2, label: 'Executive report — Last 30 days', time: '13:02' },
  ]);

  const run = (e, template) => {
    e.preventDefault();
    setRunningId(template.id);
    const form = new FormData(e.target);
    const choice = form.get('field') || template.fields[0].options[0];
    setTimeout(() => {
      setHistory((prev) => [
        { id: Date.now(), label: `${template.title} — ${choice}`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
        ...prev,
      ]);
      setRunningId(null);
    }, 1600);
  };

  return (
    <div className="mx-auto max-w-5xl px-8 py-10">
      <SectionHeading eyebrow="Turn findings into deliverables" title="Action agent" />

      <div className="mb-10 grid gap-4 md:grid-cols-2">
        {actionTemplates.map((t) => {
          const Icon = icons[t.id];
          const busy = runningId === t.id;
          return (
            <Card key={t.id} className="p-6">
              <div className="mb-4 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-ink/60">
                  <Icon className="h-4.5 w-4.5 text-gold" />
                </div>
                <div>
                  <h3 className="font-display text-lg text-parchment">{t.title}</h3>
                  <p className="text-sm text-muted">{t.description}</p>
                </div>
              </div>

              <form onSubmit={(e) => run(e, t)} className="space-y-3">
                {t.fields.map((f) => (
                  <div key={f.label}>
                    <label className="mb-1 block text-xs uppercase tracking-wide text-muted">{f.label}</label>
                    <select
                      name="field"
                      className="w-full rounded-lg border border-line bg-ink px-3 py-2 text-sm text-parchment focus:border-cyan"
                    >
                      {f.options.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                ))}
                <button
                  type="submit"
                  disabled={busy}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-gold py-2.5 text-sm font-semibold text-ink transition hover:brightness-110 disabled:opacity-60"
                >
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Generate'}
                </button>
              </form>
            </Card>
          );
        })}
      </div>

      <SectionHeading eyebrow="History" title="Recent output" />
      <div className="space-y-2">
        {history.map((h) => (
          <Card key={h.id} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <div>
                <p className="text-sm text-parchment">{h.label}</p>
                <p className="font-mono text-[11px] text-muted">{h.time}</p>
              </div>
            </div>
            <button className="flex items-center gap-1.5 text-xs text-cyan hover:underline">
              <Download className="h-3.5 w-3.5" /> Download
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
