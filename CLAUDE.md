# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Vaman Tech website is a static website showcasing the company's products and services. The site is built with vanilla HTML, CSS, and JavaScript with assets organized for maintainability and scalability.

## Project Structure

- **`index.html` / `*.html`** — Main website pages
- **`css/`** — Stylesheets (organized by component or page)
- **`js/`** — JavaScript modules and utilities
- **`assets/`** — Images, logos, icons, and other static media
- **`data/`** — JSON files for dynamic content (product data, testimonials, etc.)
- **`scripts/`** — Build utilities and deployment scripts
- **`reference-materials/`** — Design docs, brand guidelines, and reference assets

## Development Workflow

### Building & Running

This is a static website. To preview locally, use a simple HTTP server:

```bash
# Python 3
python -m http.server 8000

# Node.js (if http-server is installed)
npx http-server
```

Then navigate to `http://localhost:8000`

### File Organization

- **CSS**: Keep component-specific styles together. Use descriptive filenames (e.g., `hero.css`, `navbar.css`)
- **JavaScript**: Modularize code by feature. Keep utilities separate from page-specific logic
- **Data**: Store repetitive content (product listings, testimonials) in JSON files under `data/` and load dynamically via JavaScript
- **Assets**: Optimize images before committing. Organize in subdirectories if needed (e.g., `assets/logos/`, `assets/hero-images/`)

## Key Patterns from Reference

The reference materials include a hero video (`HeroVideo2.mp4`) and homepage design (`Home Page_2.docx`). When implementing:

- Use the homepage design as the primary visual reference
- Incorporate the hero video as a prominent element on the landing page
- Extract color schemes, typography, and layout patterns from the design documents

## Git Workflow

- Commit frequently with descriptive messages
- Keep `.gitignore` updated to exclude `node_modules/`, build artifacts, and temporary files
- Use feature branches for significant changes before merging to main

## Performance Considerations

- Minimize CSS and JavaScript in production (use minification during build if needed)
- Optimize all images before adding to the repository
- Load hero video responsively based on viewport size
- Lazy-load images below the fold for faster initial page load

## Future Enhancements

Consider these paths as the project grows:
- Add a build process (webpack, Vite) if component complexity increases
- Implement a lightweight CMS or static site generator if content becomes extensive
- Add automated image optimization in the build pipeline
- Set up CI/CD for automatic deployment to hosting (Vercel, Netlify, etc.)
