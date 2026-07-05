import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, User, ArrowRight, Loader2 } from 'lucide-react';
import { useApp } from '../lib/AppContext.jsx';
import Synapse from '../components/Synapse.jsx';

const roles = [
  {
    id: 'admin',
    icon: ShieldCheck,
    title: 'Admin',
    desc: 'Full access to insights, actions, and settings',
  },
  {
    id: 'intern',
    icon: User,
    title: 'Intern',
    desc: 'Read-only view of documents and summaries',
  },
];

export default function AuthPage() {
  const [role, setRole] = useState('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login(role, email || 'admin@company.com');
      setLoading(false);
      navigate('/dashboard');
    }, 700);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-ink px-4 py-12">
      <Synapse className="absolute inset-0 h-full w-full opacity-30" seed={3} nodeCount={16} />
      <div className="relative w-full max-w-md">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2 text-parchment">
          <span className="font-display text-lg">🧠</span>
          <span className="font-display text-lg">Company Brain</span>
        </Link>

        <div className="rounded-2xl border border-line bg-surface p-8 shadow-card">
          <h1 className="mb-1 font-display text-2xl text-parchment">Welcome back</h1>
          <p className="mb-6 text-sm text-muted">Sign in to open your organization's brain.</p>

          <div className="mb-6 grid grid-cols-2 gap-3">
            {roles.map((r) => {
              const Icon = r.icon;
              const active = role === r.id;
              return (
                <button
                  type="button"
                  key={r.id}
                  onClick={() => setRole(r.id)}
                  className={`rounded-xl border p-4 text-left transition ${
                    active ? 'border-cyan bg-cyan-soft' : 'border-line hover:border-muted'
                  }`}
                >
                  <Icon className={`mb-2 h-5 w-5 ${active ? 'text-cyan' : 'text-muted'}`} strokeWidth={1.75} />
                  <p className="text-sm font-semibold text-parchment">{r.title}</p>
                  <p className="text-xs text-muted">{r.desc}</p>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@company.com"
                className="w-full rounded-lg border border-line bg-ink px-3.5 py-2.5 text-sm text-parchment placeholder:text-muted/60 focus:border-cyan"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-line bg-ink px-3.5 py-2.5 text-sm text-parchment placeholder:text-muted/60 focus:border-cyan"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gold py-3 text-sm font-semibold text-ink transition hover:brightness-110 disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Sign in <ArrowRight className="h-4 w-4" /></>}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-muted">
            Demo only — any email and password will work.
          </p>
        </div>
      </div>
    </div>
  );
}
