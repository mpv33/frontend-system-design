# Contributing

Thanks for helping improve this workbook.

## Setup

```bash
npm install
npm run storybook
```

## Working on a problem

1. Pick a folder in `problems/` and fill in its `README.md` following the RADIO sections (Requirements, Architecture, Data model, Interface, Optimizations).
2. Put prototype components in `problems/<problem>/components/`.
3. Add a `*.stories.tsx` file next to each component. Storybook picks up `problems/**/*.stories.tsx` and `shared/**/*.stories.tsx` automatically.
4. Use `play` functions in stories for interaction tests; they run with `npm run test`.

## Shared code

Promote code to `shared/` only when at least two problems need it:

- `shared/components` – generic UI primitives (Button, Modal, …)
- `shared/hooks` – generic React hooks
- `shared/utilities` – framework-agnostic helpers
- `shared/types` – shared TypeScript types
- `shared/test-utils` – mock data factories and test helpers

## Conventions

- TypeScript strict mode; avoid `any`.
- Style with Tailwind utility classes; use `cn()` from `@shared/utilities` to compose classes.
- Components must be keyboard accessible; check the Storybook **Accessibility** panel.
- Keep stories focused: one story per meaningful state.

## Before opening a pull request

```bash
npm run lint
npm run typecheck
npm run test
```

Use [Conventional Commits](https://www.conventionalcommits.org) for commit messages, for example `feat(02-autocomplete): add keyboard navigation`.
