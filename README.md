# L’Ouest Solutions

Source repository for the L’Ouest Solutions website.

## Project structure

```
index.html              Page structure and content
assets/
  css/site.css          Responsive styles and motion system
  js/site.js            Navigation, FR/AR translations and interactions
  portfolio/            Portfolio images and project media
README.md               Project notes and maintenance guidance
.gitignore              Local development exclusions
```

## Current architecture

The website is a lightweight static site. HTML, CSS, and JavaScript are separated into dedicated files so each layer can be maintained independently.

## Editing workflow

1. Update page structure and content in `index.html`.
2. Update layout, responsive behavior, and animation styles in `assets/css/site.css`.
3. Update navigation, language switching, and interactive behavior in `assets/js/site.js`.
4. Keep portfolio media paths in sync with the references in `index.html`.
5. Verify both French and Arabic, including right-to-left layout, after content changes.

## Motion system

- Hero content uses a restrained entrance animation.
- Sections and portfolio items reveal as they enter the viewport.
- Cards and project images use subtle hover feedback.
- Motion uses opacity and transform for smooth rendering.
- `prefers-reduced-motion` is respected.

## Deployment

This repository is source control; it is not automatically the production deployment. Confirm the correct Cloudflare Worker and deployment workflow before publishing changes. The current production Worker has not been modified by these commits.


## Relaunch (December 2026)

The redesigned bilingual graphic design homepage is in `index.html`. Cloudflare Pages publishes the repository root from `main`.
