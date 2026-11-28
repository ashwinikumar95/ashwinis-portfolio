# Ashwini Kumar

Freelance portfolio site for Ashwini Kumar — RAG chatbot packages, Playwright automation, and small web apps.

Built with Next.js (static export) and deployed from this repository.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## AI-Assisted Development

This portfolio was developed using AI-assisted engineering workflows, including Cursor and ChatGPT.

AI tools supported implementation, UI development, debugging, documentation and refinement.

The resulting code, functionality, public claims and demonstrations are reviewed and validated before publication. AI assistance is part of the development workflow; it does not replace engineering judgment, testing or responsibility for the published work.

## Before you share the link

Contact details live in `src/lib/site.ts`.

Work screenshots live under `public/work/` (see [`public/work/CAPTURE.md`](public/work/CAPTURE.md)):

- Playwright evidence (Allure + CI) → `public/work/playwright/` — included in this release
- Workflow / RAG chatbot screenshots → capture real UI first; placeholders are not published in Selected work

Playwright public proof: [enterprise-playwright](https://github.com/ashwinikumar95/enterprise-playwright) · [Actions](https://github.com/ashwinikumar95/enterprise-playwright/actions)

## Deploy

This project uses `output: "export"` in `next.config.ts`, so `npm run build` writes a static site to `out/`.

Push to GitHub, then import the repo in Vercel (or any static host). No env vars required for v1.

## Scripts

- `npm run dev` — local development
- `npm run build` — production static export to `out/`
- `npm run start` — serve a non-export production build (optional; static hosts use `out/`)
- `npm run lint` — ESLint
