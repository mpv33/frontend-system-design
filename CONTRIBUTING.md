# Contributing

Thanks for helping improve **Frontend System Design**, the companion workbook for the [InterviewPro.info](https://interviewpro.info) A2Z Frontend module.

## Setup

```bash
npm install
npm run dev         # App explorer at http://localhost:5173
npm run storybook   # Storybook at http://localhost:6006
```

## Problem Structure

Every problem follows the same layout:

```text
problems/NN-problem-name/
├── README.md               # Problem details and requirements
├── diagrams/
│   ├── architecture.mmd    # Mermaid architecture diagram
│   └── data-flow.mmd       # Mermaid data-flow diagram
└── src/
    ├── App.tsx             # Problem page rendered in the explorer
    └── App.stories.tsx     # Storybook story
```

- Problem metadata (title, difficulty, level, duration, tags, and track) lives in `problems/index.ts`.
- Problem pages use the shared `ProblemOverview` component from `@shared/components`.
- Problem details match the InterviewPro.info module. Open an issue before changing a problem's requirements.

## Contributing a Solution

1. Pick a problem in `problems/`.
2. Add the solution's components, hooks, and state under the problem's `src/` folder.
3. Add a `*.stories.tsx` file next to each component. Storybook picks up `problems/**/*.stories.tsx` and `shared/**/*.stories.tsx` automatically.
4. Use `play` functions in stories for interaction tests.
5. Update the diagrams in `diagrams/` if your design changes the architecture or data flow.
6. Replace the **Solution** section of the problem's `README.md` with your write-up.

## Shared Code

Promote code to `shared/` only when at least two problems need it:

- `shared/components` – generic UI primitives (`Button`, `ProblemOverview`)
- `shared/hooks` – generic React hooks
- `shared/utilities` – framework-agnostic helpers
- `shared/types` – shared TypeScript types
- `shared/test-utils` – mock data factories and test helpers

## Conventions

- TypeScript strict mode; avoid `any`.
- Style with Tailwind utility classes and keep the monochrome theme; use `cn()` from `@shared/utilities` to compose classes.
- Components must be keyboard accessible and responsive; check the Storybook **Accessibility** panel.
- Keep stories focused: one story per meaningful state.

## Before Opening a Pull Request

```bash
npm run lint
npm run typecheck
npm run test          # or npm run test:chrome on macOS 12
```

Use [Conventional Commits](https://www.conventionalcommits.org) for commit messages, for example `feat(02-autocomplete-search): add keyboard navigation`.
