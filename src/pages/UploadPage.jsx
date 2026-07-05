import React, { useCallback, useRef, useState } from 'react';
import { UploadCloud, FileText, X, CheckCircle2, Loader2 } from 'lucide-react';
import { SectionHeading, Card } from '../components/ui.jsx';
import { documents as seedDocs } from '../lib/mockData.js';

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function UploadPage() {
  const [files, setFiles] = useState(
    seedDocs.map((d) => ({ id: d.id, name: d.name, sizeLabel: d.size, status: 'completed', progress: 100 }))
  );
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  const addFiles = useCallback((list) => {
    const items = Array.from(list).map((file) => ({
      id: `${Date.now()}-${Math.random()}`,
      name: file.name,
      sizeLabel: formatSize(file.size),
      status: 'pending',
      progress: 0,
    }));
    setFiles((prev) => [...items, ...prev]);
  }, []);

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
  };

  const removeFile = (id) => setFiles((prev) => prev.filter((f) => f.id !== id));

  const uploadAll = async () => {
    const pending = files.filter((f) => f.status === 'pending');
    if (!pending.length) return;
    setBusy(true);
    for (const f of pending) {
      setFiles((prev) => prev.map((x) => (x.id === f.id ? { ...x, status: 'processing' } : x)));
      for (let p = 20; p <= 100; p += 20) {
        await new Promise((r) => setTimeout(r, 220));
        setFiles((prev) => prev.map((x) => (x.id === f.id ? { ...x, progress: p } : x)));
      }
      setFiles((prev) => prev.map((x) => (x.id === f.id ? { ...x, status: 'completed' } : x)));
    }
    setBusy(false);
  };

  const pendingCount = files.filter((f) => f.status === 'pending').length;

  return (
    <div className="mx-auto max-w-4xl px-8 py-10">
      <SectionHeading eyebrow="Ingest" title="Feed the brain" />
      <p className="-mt-2 mb-8 max-w-xl text-sm text-muted">
        PDF, DOCX, or TXT — up to 10MB each. More documents means more
        relationships the brain can find between them.
      </p>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-14 text-center transition ${
          dragging ? 'border-cyan bg-cyan-soft' : 'border-line hover:border-muted'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && addFiles(e.target.files)}
        />
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-raised">
          <UploadCloud className="h-6 w-6 text-gold" />
        </div>
        <p className="font-display text-lg text-parchment">
          {dragging ? 'Drop it in' : 'Drag files here'}
        </p>
        <p className="mt-1 text-sm text-muted">or click to browse</p>
        <div className="mt-4 flex gap-2 font-mono text-[11px] text-muted">
          {['PDF', 'DOCX', 'TXT'].map((t) => (
            <span key={t} className="rounded border border-line px-2 py-1">{t}</span>
          ))}
        </div>
      </div>

      {files.length > 0 && (
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-lg text-parchment">Documents ({files.length})</h3>
            <button
              onClick={uploadAll}
              disabled={busy || pendingCount === 0}
              className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-ink transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {pendingCount > 0 ? `Process ${pendingCount} new` : 'All processed'}
            </button>
          </div>

          <div className="space-y-2">
            {files.map((f) => (
              <Card key={f.id} className="p-4">
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 shrink-0 text-cyan" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-parchment">{f.name}</p>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
                      <span>{f.sizeLabel}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        {f.status === 'completed' && <CheckCircle2 className="h-3 w-3 text-success" />}
                        {f.status === 'processing' && <Loader2 className="h-3 w-3 animate-spin text-cyan" />}
                        {f.status === 'completed' ? 'Indexed' : f.status === 'processing' ? 'Processing' : 'Queued'}
                      </span>
                    </div>
                  </div>
                  <button onClick={() => removeFile(f.id)} className="rounded p-1 text-muted hover:bg-white/5 hover:text-parchment">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-line">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      f.status === 'completed' ? 'bg-success' : 'bg-cyan'
                    }`}
                    style={{ width: `${f.progress}%` }}
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
