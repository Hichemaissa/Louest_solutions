# L’Ouest Solutions

Source repository for the L’Ouest Solutions website.

## Current architecture

The website is currently a lightweight static HTML page. The primary entry point is `index.html`, which contains:
- Page structure and content sections
- Responsive CSS and visual styles
- French/Arabic language switching and navigation behavior
- Progressive motion effects and scroll-reveal behavior

Portfolio media is referenced from `assets/portfolio/`. Keep those paths intact unless the corresponding HTML references are updated at the same time.

## Editing workflow

1. Review the existing markup and asset references before changing page structure.
2. Keep layout responsive across desktop and mobile.
3. Prefer CSS transforms and opacity for animation performance.
4. Respect `prefers-reduced-motion` so motion-sensitive visitors are not forced into animation.
5. Verify French and Arabic content, including RTL layout, after any content or navigation change.
6. Do not deploy to the production Cloudflare Worker until the target Worker and its current source have been confirmed.

## Motion

The current motion layer is intentionally subtle:
- Hero content enters with a short staggered rise.
- Sections and portfolio items reveal as they enter the viewport.
- Cards and project images use restrained hover feedback.
- Visitors who prefer reduced motion receive the non-animated experience.

## Deployment

The repository is source control; it is not automatically the production deployment. Confirm the Cloudflare Worker and deployment workflow before publishing changes.
