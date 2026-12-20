# Frontend System Design

A hands-on workbook of **20 frontend system design problems**, from a notification system to a full frontend delivery platform. Each problem has a structured write-up (RADIO framework) and room for working prototypes built with React, TypeScript and Tailwind CSS, documented in Storybook.

## Tech stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) for dev server and builds
- [Tailwind CSS v4](https://tailwindcss.com)
- [Storybook](https://storybook.js.org) for component docs, interaction tests and accessibility checks
- [Vitest](https://vitest.dev) (browser mode via Playwright) for running stories as tests
- [oxlint](https://oxc.rs) for linting

## Getting started

```bash
npm install
npm run dev              # app index at http://localhost:5173
npm run storybook        # Storybook at http://localhost:6006
```

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build the app |
| `npm run storybook` | Start Storybook |
| `npm run build-storybook` | Build a static Storybook |
| `npm run test` | Run story tests with Vitest |
| `npm run lint` | Lint with oxlint |
| `npm run typecheck` | Type-check without emitting |

## Project structure

```
frontend-system-design/
├── docs/          # Roadmap, stack, architecture guidelines, interview strategy
├── problems/      # 20 problems, each with README.md + components/
├── shared/        # Reusable components, hooks, utilities, types, test utils
├── src/           # App shell that indexes all problems
└── .storybook/    # Storybook configuration
```

Import shared code with the `@shared/*` alias, for example `import { Button } from '@shared/components'`.

## Problems

| # | Problem | Difficulty |
| --- | --- | --- |
| 01 | [Notification System](problems/01-notification-system) | Beginner |
| 02 | [Autocomplete Search](problems/02-autocomplete-search) | Beginner |
| 03 | [Data Table / Grid](problems/03-data-table-grid) | Intermediate |
| 04 | [File Explorer](problems/04-file-explorer) | Intermediate |
| 05 | [News Feed](problems/05-news-feed) | Intermediate |
| 06 | [Rich Text Editor](problems/06-rich-text-editor) | Advanced |
| 07 | [Real-time Chat](problems/07-realtime-chat) | Intermediate |
| 08 | [Kanban Board](problems/08-kanban-board) | Intermediate |
| 09 | [Multi-step Form Builder](problems/09-multistep-form-builder) | Intermediate |
| 10 | [Collaborative Editor](problems/10-collaborative-editor) | Advanced |
| 11 | [Design System](problems/11-design-system) | Intermediate |
| 12 | [State Management Library](problems/12-state-management-library) | Advanced |
| 13 | [Micro-frontend Platform](problems/13-micro-frontend-platform) | Advanced |
| 14 | [Frontend SDK Platform](problems/14-frontend-sdk-platform) | Advanced |
| 15 | [High-traffic E-commerce](problems/15-high-traffic-ecommerce) | Advanced |
| 16 | [Offline-first App](problems/16-offline-first-app) | Advanced |
| 17 | [Browser IDE](problems/17-browser-ide) | Advanced |
| 18 | [Frontend Observability](problems/18-frontend-observability) | Advanced |
| 19 | [Multi-tenant Platform](problems/19-multitenant-platform) | Advanced |
| 20 | [Frontend Delivery Platform](problems/20-frontend-delivery-platform) | Advanced |

## Documentation

- [Roadmap](docs/roadmap.md)
- [Technology stack](docs/technology-stack.md)
- [Architecture guidelines](docs/architecture-guidelines.md)
- [Interview strategy](docs/interview-strategy.md)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
