# SwarajRise — Premium Architecture & Engineering Website

React + TypeScript + Vite + Bun + Tailwind CSS v4 + Framer Motion + React Router + Lucide React.

## Run
```bash
bun install
bun run dev
```

## Validate and build
```bash
bun run typecheck
bun run build
bun run preview
```

## Routes
- `/` Home
- `/about` About
- `/projects` Projects
- `/contact` Contact

## Temporary assets
Hero, service, and editorial images use temporary Unsplash photography. Project and team paths are retained from the original SwarajRise repository and use temporary image fallbacks until you add original assets.

Add original files under `public/assets/` using the paths listed in `public/assets/README.md`. The repository's existing `public/assets` symlink did not expose the actual image/video binaries in its public Git tree, so they are not bundled here.

The logo is currently a typographic placeholder. Replace it with your approved `images/logo/logopng.png` when available.

Contact form validates and opens a prefilled email using `mailto:`. It does not pretend to submit to a backend.
