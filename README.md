# Company Brain — Frontend

An AI-powered organizational memory and decision-intelligence platform. This is a complete, runnable React + Tailwind frontend, wired to realistic mock data so every screen works out of the box, with a small `api/client.js` layer ready to swap in a real backend.

## Stack

- React 18 + React Router 6
- Tailwind CSS (custom design system — see `tailwind.config.js`)
- Vite
- lucide-react icons

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). Sign in with any email/password — it's a demo auth flow stored in `localStorage`.

Build for production:

```bash
npm run build
npm run preview
```

## Pages

| Route | Purpose |
|---|---|
| `/` | Landing page |
| `/auth` | Role-based sign-in (Admin / Intern) |
| `/dashboard` | Stats, active risks, opportunities, knowledge gaps, graph preview |
| `/upload` | Drag-and-drop document ingestion |
| `/graph` | Interactive entity relationship graph |
| `/insights` | Filterable, searchable feed of everything the brain has found |
| `/chat` | Q&A with cited sources and confidence scores |
| `/action` | Generate onboarding guides, reports, summaries, SOPs |

## Wiring up a real backend

All mock data lives in `src/lib/mockData.js`. Replace calls to it with fetches to your API — a starter client is at `src/api/client.js`, pointed at `VITE_API_URL` (see `.env.example`).

## Design notes

The visual system leans into the product's core idea — knowledge as *relationships*, not isolated facts — with a recurring "synapse" motif (`src/components/Synapse.jsx`): connected nodes in the hero, sign-in background, and sidebar nav thread. Palette is ink/near-black with cyan (connections), gold (insight/action), and violet (agent) accents; type pairs a Fraunces display serif with Inter for body copy and IBM Plex Mono for data, citations, and labels.
