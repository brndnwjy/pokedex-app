<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project AI Agent Guidelines

This repository is a TypeScript-based Pokemon app powered by the PokeAPI. The AI should produce clean, DRY code, respect atomic design, and prefer well-structured architecture over quick fixes.

## Core principles

- Use TypeScript everywhere. Avoid `any` and prefer strict typing.
- Follow DRY: extract shared logic into reusable hooks, services, and utilities.
- Apply design patterns only when they add clarity, maintainability, or reduce duplication.
- Organize code by feature and responsibility, not by layer only.
- Keep UI components small, presentational, and composable.
- Prefer functional components and hooks for state and side effects.

## Recommended folder structure

- `src/app/` - application shell, routes, global providers, and layout.
- `src/components/` - reusable UI components and atomic design primitives.
- `src/hooks/` - custom hooks for data fetching, state orchestration, and reusable behavior.
- `src/services/` - API clients, adapters, and domain-specific service abstractions.
- `src/lib/` - shared utilities, type definitions, constants, and helpers.
- `src/features/` - feature folders for domain-specific functionality and page-specific flows.

## Atomic design guidance

Use components at different abstraction levels:

- `atoms/` - smallest UI pieces (buttons, badges, inputs, icons).
- `molecules/` - composed UI pieces (cards, search bars, list items).
- `organisms/` - page sections or self-contained UI blocks (pokemon list panel, pokemon detail section).
- `templates/` - route/page scaffolding that composes organisms and layouts.

## Feature organization example

For a Pokemon browsing feature, prefer a structure like:

- `src/features/pokemon/`
  - `components/` - feature-specific components
  - `hooks/` - hooks scoped to Pokemon interactions
  - `services/` - PokeAPI client and transformations for Pokemon
  - `types.ts` - feature-specific types
  - `constants.ts` - feature-specific constants

## Fetching and hooks

- Keep API calls in `src/services/pokemon.ts` or `src/services/pokeApi.ts`.
- Use custom hooks in `src/hooks/` for fetch logic and state management, e.g. `usePokemonList`, `usePokemonDetails`.
- Keep components free of fetch logic; inject data via props whenever feasible.
- Use `fetch` or `next/fetch` from Next.js only inside hooks/services or server-side utilities.

## Design patterns and architecture

- Use the Repository or Adapter pattern for API interaction if it provides a cleaner boundary between UI and network logic.
- Use the Factory pattern for creating typed request payloads or mapped domain objects only when it simplifies branching logic.
- Use the Composite pattern for building complex UI from atoms/molecules/organisms.
- Favor simple composition and hooks over heavyweight patterns.

## TypeScript expectations

- Define explicit types for API responses, props, and hook return values.
- Use mapped types, discriminated unions, and utility types where they improve correctness.
- Avoid `unknown` unless safety is enforced by runtime checks.

## Example responsibilities

- `src/hooks/usePokemonList.ts` - fetch and manage list paging, loading, and error state.
- `src/hooks/usePokemonDetails.ts` - fetch Pokemon details and transform API response.
- `src/components/atoms/` - `Button`, `Badge`, `TextInput`, `Skeleton`.
- `src/components/molecules/` - `PokemonCard`, `PokemonSearch`, `PokemonListItem`.
- `src/components/organisms/` - `PokemonList`, `PokemonDetailsPanel`.
- `src/services/pokeApi.ts` - PokeAPI client and endpoint helpers.
- `src/lib/types/pokemon.ts` - shared Pokemon types and response models.

## Best practices for AI contributions

- Prefer readable code over clever one-liners.
- Keep components pure and avoid unnecessary side effects.
- Use `const` and `readonly` when data should not change.
- Keep styling scoped and consistent, using `globals.css` for shared tokens.
- Add comments only when they explain intent or complex behavior.

## Review checklist

- Does the component follow atomic design and folder separation?
- Is the API logic extracted to a service or hook?
- Are types explicit with no `any`?
- Is repeated logic centralized in utilities or shared hooks?
- Is the app easy to reason about for Pokemon data fetching and display?
