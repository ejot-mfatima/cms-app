# cms-app — CMS Micro Frontend (MFA Demo)

> **Remote MFE** — exposes CMS components via Module Federation to be consumed by `shell-app` or any other host.

## Related Repos

| Repo | Role | Port |
|------|------|------|
| [shell-app](https://github.com/ejot-mfatima/shell-app) | Host / Container | :3000 |
| **cms-app** ← you are here | Remote MFE | :3001 |
| [analytics-app](https://github.com/ejot-mfatima/analytics-app) | Remote MFE | :3002 |

## Exposed Modules

| Module | Component | Description |
|--------|-----------|-------------|
| `./CmsDashboard` | `CmsDashboard` | Stats cards: articles, published, drafts, authors |
| `./ContentManager` | `ContentManager` | Filterable article table with delete |

## Getting Started

```bash
npm install
npm run dev   # http://localhost:3001  (standalone dev mode)
```

## Module Federation Config

```ts
// vite.config.ts
federation({
  name: 'cmsApp',
  filename: 'remoteEntry.js',
  exposes: {
    './CmsDashboard': './src/components/CmsDashboard/index.tsx',
    './ContentManager': './src/components/ContentManager/index.tsx',
  },
  shared: ['react', 'react-dom'],
})
```

The `remoteEntry.js` is available at:
- **Dev**: `http://localhost:3001/assets/remoteEntry.js`
- **Build**: `dist/assets/remoteEntry.js`

## Project Structure

```
src/
├── main.tsx                          # Async bootstrap entry (MFE pattern)
├── bootstrap.tsx                     # ReactDOM.render
├── App.tsx                           # Standalone dev wrapper
├── index.css                         # Tailwind directives
│
├── types/
│   └── index.ts                      # Article, CmsStats types
│
└── components/
    ├── CmsDashboard/
    │   ├── index.tsx                 # ← EXPOSED: stats overview
    │   └── StatsCard.tsx             # Coloured metric card
    └── ContentManager/
        ├── index.tsx                 # ← EXPOSED: article manager
        ├── ArticleTable.tsx          # Table shell + header
        └── ArticleRow.tsx            # Single article row + status badge
```

## Tech Stack

React 18 · TypeScript 5 · Vite 5 · @originjs/vite-plugin-federation · Tailwind CSS 3
