# Journalist AI

A React and Vite frontend for a mock editorial workspace. Article, journalist, source, and profile changes live in the current application session. Authentication forms, AI tools, fact-checking, and publication workflows use frontend simulations.

## Development

Use Node.js 20.19.x or 22.12 and later, consistent with the engine range in package.json.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install locked dependencies |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm test` | Run Vitest |
| `npm run test:coverage` | Run Vitest and write statement, branch, function, and line coverage |
| `npm run check` | Run lint, Vitest with coverage, and the production build |
| `npm run build` | Build production assets |
| `npm run preview` | Serve the production build locally |

## Routes

| Area | Paths |
| --- | --- |
| Public | `/`, `/login`, `/register` |
| Workspace | `/dashboard`, `/trending`, `/my-articles`, `/sources`, `/admin`, `/profile` |
| Article writer | `/ai-article-writer`, `/ai-article-writer/:articleId` |
| Discovery | `/explore`, `/articles/:id`, `/journalists/:id` |
| Visitor | `/visitor`, `/visitor/explore`, `/visitor/articles/:id`, `/visitor/journalists/:id`, `/visitor/profile` |

The router and shared layouts live under src/routes and src/components/layout. Redux configuration lives under src/app. Feature directories organize views, controller hooks, domain models, services, and tests as needed. The editor has its own subfeature under articles.

The EN and AR buttons switch the interface immediately and persist the preference in browser storage. Catalogs are paired under src/i18n/locales. Article content and other record data retain their original language.

Coverage details are written to coverage/index.html and coverage/coverage-final.json. Browser automation is deferred to the backend integration phase. See the [engineering audit](docs/engineering-audit.md) for current test evidence and the remaining manual or browser checks.
