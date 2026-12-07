# L’Ouest Solutions

A modern, motion-led digital studio website starter.

## Stack
- React + TypeScript
- Vite
- Motion for React
- CSS custom properties for the visual system

## Getting started
```bash
npm install
npm run dev
```

## Quality checks
```bash
npm run typecheck
npm run build
```

## Project structure
```
public/                 Static assets
src/
  components/           Reusable UI components
  lib/                  Motion presets and utilities
  styles/               Global styles and design tokens
  App.tsx               Application shell
  main.tsx              Entry point
```

## Motion principles
- Use restrained, purposeful transitions.
- Respect `prefers-reduced-motion`.
- Prefer opacity and transform animations for smooth rendering.
- Keep animation timing and easing consistent through shared presets.

## Deployment
This repository is a clean source foundation. It is not connected to or deployed over the currently published Cloudflare Worker. Configure the appropriate build and deployment pipeline only after confirming the live site's source and routing.
