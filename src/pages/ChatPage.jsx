import React, { useEffect, useRef, useState } from 'react';
import { Send, Copy, Check } from 'lucide-react';
import { ConfidenceMeter } from '../components/ui.jsx';

const suggested = [
  'What are the current risks?',
  'Who owns Feature X?',
  'Draft an onboarding guide for a backend hire',
];

function respondTo(question) {
  return {
    content:
      `Here's what the indexed documents say about "${question}":\n\n` +
      `1. Engineering flagged this as a priority in the last planning cycle.\n` +
      `2. Independent reports from support and hiring point the same direction.\n` +
      `3. Nothing in the current documents contradicts this reading.\n\n` +
      `Want me to turn this into a report or dig into one of the sources?`,
    citations: [
      { file: 'Meeting_Notes.pdf', page: 2, snippet: 'Team raised staffing as the primary blocker.' },
      { file: 'Customer_Complaints.pdf', page: 1, snippet: 'Multiple reports describe the same failure pattern.' },
    ],
    confidence: 84,
  };
}

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: "I'm the Company Brain assistant. Ask about risks, people, projects, or ask me to generate a document — I'll answer with sources.",
    },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const send = (text) => {
    const q = (text ?? input).trim();
    if (!q) return;
    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', content: q }]);
    setInput('');
    setThinking(true);
    setTimeout(() => {
      const r = respondTo(q);
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'assistant', ...r }]);
      setThinking(false);
    }, 1100);
  };

  const copy = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="mx-auto flex h-screen max-w-3xl flex-col px-8 py-8">
      <div className="mb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Ask</p>
        <h1 className="font-display text-2xl text-parchment">Chat with your company</h1>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto pb-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                m.role === 'user' ? 'bg-gold text-ink' : 'border border-line bg-raised text-parchment'
              }`}
            >
              <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>

              {m.citations && (
                <div className="mt-3 space-y-1.5 border-t border-line pt-3">
                  <p className="font-mono text-[10px] uppercase tracking-wide text-muted">Sources</p>
                  {m.citations.map((c, i) => (
                    <div key={i} className="rounded-lg bg-ink/50 px-3 py-2 text-xs">
                      <span className="font-mono text-cyan">{c.file}</span>
                      <span className="text-muted"> · p.{c.page}</span>
                      <p className="mt-0.5 text-muted">{c.snippet}</p>
                    </div>
                  ))}
                </div>
              )}

              {m.confidence && (
                <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                  <ConfidenceMeter value={m.confidence} />
                  <button
                    onClick={() => copy(m.id, m.content)}
                    className="flex items-center gap-1.5 text-xs text-muted hover:text-parchment"
                  >
                    {copiedId === m.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedId === m.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {thinking && (
          <div className="flex justify-start">
            <div className="flex items-center gap-1.5 rounded-2xl border border-line bg-raised px-4 py-3">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-muted"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length < 3 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {suggested.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="rounded-full border border-line px-3 py-1.5 text-xs text-muted transition hover:border-muted hover:text-parchment"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="flex items-center gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about your organization..."
          className="flex-1 rounded-xl border border-line bg-raised px-4 py-3 text-sm text-parchment placeholder:text-muted/60 focus:border-cyan"
        />
        <button
          type="submit"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold text-ink transition hover:brightness-110"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
