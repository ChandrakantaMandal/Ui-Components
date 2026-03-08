# CodeXUI

CodeXUI is a modern UI library and docs site built with Next.js, React, TypeScript, Tailwind CSS v4, and Fumadocs.

It combines:

- a marketing/landing site
- a browsable docs experience
- a component and block showcase
- registry-ready component exports under `public/r`
- MDX-based documentation for components, blocks, and hooks

## Features

- Next.js 16 App Router setup
- React 19 + TypeScript
- Tailwind CSS v4 styling
- Fumadocs-powered documentation
- MDX docs and page tree generation
- dark mode with `next-themes`
- animated UI examples using `motion`
- dedicated pages for Components, Templates, and Pricing

## Main routes

- `/` — landing page
- `/docs` — documentation site
- `/components` — components overview page
- `/templates` — templates/blocks overview page
- `/pricing` — pricing page

## Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- Fumadocs UI / Fumadocs MDX
- Lucide icons
- next-themes
- next-view-transitions

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Available scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

### What these do

- `npm run dev` — generates Fumadocs MDX output and starts Next.js in dev mode
- `npm run build` — generates docs output and builds the production app
- `npm run start` — starts the production server
- `npm run lint` — runs ESLint

## Project structure

```text
app/                Next.js routes and layouts
components/         UI, landing, docs, and showcase components
content/docs/       MDX documentation content
config/             app configuration data
hooks/              reusable React hooks
lib/                utilities, actions, and docs source setup
public/r/           registry JSON files for components/hooks
registry/           registry definitions used to generate exports
source.config.ts    Fumadocs content collections config
```

## Documentation content

The docs content is stored in:

- `content/docs/components`
- `content/docs/blocks`
- `content/docs/hooks`
- `content/docs/meta.json`

If you want a component or block to appear in the docs navigation or listing pages, make sure it is included in `content/docs/meta.json`.

## Registry files

This project includes registry-ready JSON files in `public/r/`.

These files are used for copy/install flows and reference component, hook, and dependency metadata.

## Theming

Dark mode is handled with `next-themes` and the app uses a class-based theme setup.

## Notes

- Fumadocs content is generated as part of the `dev` and `build` scripts.
- Many showcased UI components live under `components/codexui/`.
- Docs layout configuration lives mainly in `app/layout.config.tsx` and `app/docs/layout.tsx`.

## Deployment

You can deploy this project like a standard Next.js app.

For best results, use a platform that supports Next.js App Router well, such as Vercel.
