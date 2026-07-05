const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export const api = {
  upload: (files) => {
    const formData = new FormData();
    files.forEach((f) => formData.append('files', f));
    return fetch(`${API_BASE}/upload`, { method: 'POST', body: formData }).then((r) => r.json());
  },
  getDashboard: () => request('/dashboard'),
  getInsights: () => request('/insights'),
  getGraph: () => request('/graph'),
  askQuestion: (query) => request('/chat', { method: 'POST', body: JSON.stringify({ query }) }),
  runAction: (action, params) => request('/action', { method: 'POST', body: JSON.stringify({ action, params }) }),
};
