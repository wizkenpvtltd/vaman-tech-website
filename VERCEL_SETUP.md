# Vercel Auto-Deploy Setup

## Status

- ✅ Deployed to Vercel: https://vaman-tech-website.vercel.app
- ✅ Code pushed to GitHub: https://github.com/wizkenpvtltd/vaman-tech-website (branch `main`)
- ⏳ **Git integration not yet connected** — needs one manual step (below)

## Remaining step: connect the repo in the Vercel dashboard

`vercel git connect` fails from the CLI because the Vercel GitHub App has not been
installed on the `wizkenpvtltd` organization. Installing it is an authorization
step that must happen in the browser.

1. Open https://vercel.com/wiz-ken/vaman-tech-website/settings/git
2. **Connect Git Repository** → **GitHub** → authorize
3. If prompted, install the Vercel app for the `wizkenpvtltd` org
4. Select `vaman-tech-website`

If the repo isn't listed, its access scope is too narrow: use **Configure GitHub App**
and grant access to that repository specifically.

## After connecting

```bash
git add .
git commit -m "Description of changes"
git push origin main
```

Vercel builds and deploys on every push to `main`. Pushes to other branches get
preview deployments with their own URLs.

## Project details

| | |
|---|---|
| Project | `vaman-tech-website` |
| Production URL | https://vaman-tech-website.vercel.app |
| Dashboard | https://vercel.com/wiz-ken/vaman-tech-website |
| Repo | https://github.com/wizkenpvtltd/vaman-tech-website |
| Production branch | `main` |

## Manual deploy (works today, no Git integration needed)

```bash
vercel --prod
```

## Known issues

- The contact form does not submit anywhere. It posts to `#contact` and shows a
  JavaScript alert. Needs a real endpoint before launch.
- `reference-materials/HeroVideo2.mp4` (34MB) is committed to git history. Works,
  but the video would sit better under `assets/video/` as a production asset.
