import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Upload, Compass, Zap } from 'lucide-react';
import Synapse from '../components/Synapse.jsx';

const pillars = [
  {
    icon: Upload,
    step: 'Feed it',
    title: 'Point it at what you already have',
    body: 'Docs, meeting notes, tickets, spreadsheets. Company Brain reads them and builds a map of who, what, and why.',
  },
  {
    icon: Compass,
    step: 'It notices',
    title: 'Risks and openings surface on their own',
    body: 'No one has to ask the right question. Contradictions, stalled plans, and rising demand get flagged before they become fire drills.',
  },
  {
    icon: Zap,
    step: 'You act',
    title: 'Turn a finding into a document in one step',
    body: 'Onboarding guides, executive reports, SOPs — generated from what is actually true across your files, with sources attached.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-ink text-parchment">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <span className="font-display text-lg">🧠</span>
          <span className="font-display text-lg tracking-tight">Company Brain</span>
        </div>
        <nav className="flex items-center gap-3">
          <Link to="/auth" className="text-sm text-muted transition hover:text-parchment">
            Sign in
          </Link>
          <Link
            to="/auth"
            className="rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-ink transition hover:brightness-110"
          >
            Get started
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <Synapse className="absolute inset-0 h-full w-full opacity-70" nodeCount={26} seed={11} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/10 via-ink/60 to-ink" />

        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-cyan">
            Built for VYNEDAM Talent Hunt 2K26 — Problem 04
          </p>
          <h1 className="font-display text-4xl font-medium leading-[1.15] sm:text-5xl md:text-6xl">
            Knowledge isn't data.
            <br />
            <span className="italic text-gold">It's the relationships between it.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            Company Brain turns scattered documents into a living map of your
            organization — then tells you what's about to go wrong, what's
            working, and what to do next.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/auth"
              className="group inline-flex items-center gap-2 rounded-xl bg-gold px-7 py-3.5 font-semibold text-ink transition hover:brightness-110"
            >
              Open the brain
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <a
              href="#how-it-works"
              className="rounded-xl border border-line px-7 py-3.5 font-medium text-parchment transition hover:border-muted hover:bg-white/5"
            >
              See how it works
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-24">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">How it works</p>
        <h2 className="mb-14 font-display text-3xl">Three moves. No dashboards to babysit.</h2>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {pillars.map(({ icon: Icon, step, title, body }, i) => (
            <div key={step} className="relative bg-surface p-8">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{step}</span>
              <div className="my-5 flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-raised">
                <Icon className="h-5 w-5 text-gold" strokeWidth={1.75} />
              </div>
              <h3 className="mb-2 font-display text-lg leading-snug">{title}</h3>
              <p className="text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quote strip */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <p className="font-display text-2xl italic leading-relaxed text-parchment">
            "Most AI systems wait for a question. This one goes looking for
            the answer before anyone thinks to ask."
          </p>
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-xs text-muted sm:flex-row">
        <span>© 2026 Company Brain</span>
        <span className="font-mono">Built for the VYNEDAM Talent Hunt 2K26 hackathon</span>
      </footer>
    </div>
  );
}
