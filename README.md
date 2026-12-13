# saad.phd

Minimal personal website, interactive CV, research philosophy, publications & paper sites, and projects for **Saad Elbeleidy**.

Built with **Vite**, **React**, **TypeScript**, **Tailwind CSS v4**, and **Sveltia CMS**, with static HTML pre-rendering for every route so it deploys cleanly to both **GitHub Pages** and **Netlify**.

## Structure

- `src/content/` — CMS-managed JSON content (edited via Sveltia CMS at `/admin/` using **Preview Workflow** for draft PRs or direct publish):
  - `profile.json` — name, greeting, portrait, homepage bio paragraphs, consulting copy, booking link, social links, languages
  - `research.json` — research philosophy, core principles, dissertation callout, current focus areas
  - `experience/*.json` — CV roles (reorderable, with `hidden` toggle)
  - `education/*.json` — degrees & dissertation link
  - `publication-types/*.json` — extensible, reorderable publication sections (Full Papers, LBRs, Workshops, Workshop Papers, White Papers, etc.)
  - `publications/*.json` — HRI/robotics and earlier ML publications, paper site links, BibTeX
  - `talks/*.json` — invited & contributed talks shown on `/talks`
  - `projects/*.json` — Work & Open Source + Just for Fun projects with roles
- `src/data/` — Thin TypeScript loaders around `src/content/`
- `src/pages/` — `/`, `/cv`, `/research`, `/publications`, `/talks`, `/projects`, and `404`
- `public/admin/` — Sveltia CMS admin UI (`index.html` and `config.yml`)
- `scripts/prerender.mjs` — writes static HTML for every route into `dist/`

## Editing Content with Sveltia CMS

Open `/admin/` (locally via `npm run dev` at `http://localhost:5173/admin/`, or live at `https://saad.phd/admin/`):

1. **Local editing (zero auth)**: Run `npm run dev`, open `/admin/`, and click **Work with Local Repository** (Chrome/Edge File System Access API) to edit `src/content/*.json` directly on disk with instant Vite reload.
2. **GitHub Personal Access Token (fastest on GitHub Pages / Deploy Previews)**: Open `/admin/` and click **Sign In Using Access Token**. Because **Preview Workflow** (`publish_mode: preview` with `direct_publish: true`) is enabled, create a fine-grained token for `sbeleidy/portfolio` with **Contents: Read and write** and **Pull requests: Read and write**. Clicking **Save** opens a draft PR (triggering a Deploy Preview); clicking **Save and Publish** commits directly to the target branch.
3. **One-click GitHub OAuth (optional)**:
   - **On Netlify**: Register a GitHub OAuth App with callback `https://api.netlify.com/auth/done` and add it in Netlify under *Project configuration → Security → OAuth → GitHub*. No `config.yml` change is needed.
   - **On GitHub Pages**: Deploy [`sveltia/sveltia-cms-auth`](https://github.com/sveltia/sveltia-cms-auth) to Cloudflare Workers and add `base_url: https://<your-worker>.workers.dev` under `backend:` in `public/admin/config.yml`.

## Commands

```bash
npm install
npm run dev        # local dev server (includes /admin/ CMS)
npm run typecheck  # TypeScript check
npm run build      # production build + static route pre-rendering
npm run preview    # preview built dist/
```

## Deployment

- **Deploy Previews**: On Netlify Deploy Previews and Branch Deploys, `scripts/prerender.mjs` automatically rewrites `branch:` in `dist/admin/config.yml` to the preview's Git branch (`$HEAD`), so testing `/admin/` on a PR commits to that PR branch instead of `main`.
- **GitHub Pages**: `.github/workflows/deploy.yml` builds and publishes `dist/` on push to `main`, with `public/CNAME` set to `saad.phd`. (In GitHub repo Settings → Pages, set Source to **GitHub Actions**.)
- **Netlify**: `netlify.toml` publishes `dist/` on Node 22.
