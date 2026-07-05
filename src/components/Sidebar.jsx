import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Upload, Share2, Lightbulb, MessageSquare, Zap, LogOut, Brain } from 'lucide-react';
import { useApp } from '../lib/AppContext.jsx';

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/upload', label: 'Upload', icon: Upload },
  { to: '/graph', label: 'Graph', icon: Share2 },
  { to: '/insights', label: 'Insights', icon: Lightbulb },
  { to: '/chat', label: 'Chat', icon: MessageSquare },
  { to: '/action', label: 'Action agent', icon: Zap },
];

export default function Sidebar() {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  return (
    <aside className="relative flex h-screen w-60 shrink-0 flex-col border-r border-line bg-surface">
      <div className="flex items-center gap-2 px-5 py-6">
        <Brain className="h-5 w-5 text-gold" />
        <span className="font-display text-lg tracking-tight text-parchment">Company Brain</span>
      </div>

      <nav className="relative flex-1 px-3">
        {/* synapse thread connecting the nav */}
        <svg className="pointer-events-none absolute left-[27px] top-2 h-[calc(100%-16px)] w-px" width="2">
          <line x1="1" y1="0" x2="1" y2="100%" stroke="#242B39" strokeWidth="2" />
        </svg>
        <ul className="relative space-y-1">
          {items.map(({ to, label, icon: Icon }) => (
            <li key={to} className="relative">
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                    isActive
                      ? 'bg-white/[0.06] text-parchment'
                      : 'text-muted hover:bg-white/[0.03] hover:text-parchment'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative flex h-4 w-4 items-center justify-center">
                      <span
                        className={`absolute -left-[13px] h-1.5 w-1.5 rounded-full transition ${
                          isActive ? 'bg-cyan animate-pulseDot' : 'bg-line'
                        }`}
                      />
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    {label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-line px-4 py-4">
        <div className="mb-3 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-soft font-mono text-xs text-violet">
            {(user?.name || 'U').slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm text-parchment">{user?.name || 'Guest'}</p>
            <p className="truncate font-mono text-[11px] uppercase tracking-wide text-muted">{user?.role || 'viewer'}</p>
          </div>
        </div>
        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-muted transition hover:bg-white/5 hover:text-parchment"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign out
        </button>
      </div>
    </aside>
  );
}
