# Final Pre-Deployment Checklist — Keshav Projects

**Deployment status:** Not deployed. No Git push was performed. This checklist covers a Cloudflare Pages **frontend preview only**, not a production-ready business platform.

## Repository and Git state

- [x] Inspected the project configuration, application routes/components, data, tests, Supabase client and migration, assets, environment template, and deployment documentation.
- [x] Current branch: `cloudflare-preview`.
- [x] Remote `origin`: `https://github.com/sivakumarvammi/keshav-real-estate-platform.git`.
- [x] Do not push directly over `main` or force-push.
- [x] No Git commit, push, force-push, merge, reset, clean, or deployment operation was run during the SEO review and fix pass.

## Contact information and private-data review

- [x] Public business phone configuration is `9912999060`; the call target is `tel:9912999060`.
- [x] WhatsApp is `https://wa.me/919912999060` (message parameters are URL-encoded).
- [x] Contact configuration and browser-visible links match those values. No alternate business phone or WhatsApp target was found.
- [ ] One different 10-digit value, `9876543210`, remains only as a **synthetic visitor input in a test fixture** in `tests/App.test.tsx`; it is not a displayed business number, phone link, or WhatsApp target. Do not treat it as contact configuration.
- [x] No real `.env` file is present. `.gitignore` excludes `.env`, `.env.*`, `node_modules`, and `dist`, while allowing `.env.example`.
- [x] `.env.example` contains placeholder Supabase values and the confirmed public contact configuration; it contains no service-role key.
- [x] A scan found no common private-key or service-role credential patterns. No private customer records were found. At the current `HEAD`, the only tracked file is `README.md`; the remaining application files are untracked and must be reviewed before staging.
- [x] The root name/version in `package-lock.json` now match `package.json`.

## Build and runtime verification

- [x] `npm run lint` — passed.
- [x] `npm run typecheck` — passed.
- [x] `npm run build` — passed (client bundle + SSR + **21 prerendered files**, including `sitemap.xml`, `robots.txt`, `404.html`, `admin-app.html`, and `logo.png`).
- [x] `npm run test` — passed (**44 tests** across `tests/App.test.tsx` and `tests/seo.test.tsx`).
- [x] Production output includes flat prerendered HTML files for public routes, `dist/404.html` (`noindex, nofollow`) for genuine HTTP 404s, `dist/admin-app.html` outside `/admin/*` targeted by `public/_redirects` (`/admin/*  /admin-app.html  200`), and `public/_headers` setting `X-Robots-Tag: noindex, nofollow` + `Cache-Control: no-store` on `/admin/*` and `/admin-app.html`.
- [x] `public/robots.txt` allows crawling so search engines can observe `noindex, nofollow` and `X-Robots-Tag` on `/admin/*`. **Note:** `noindex` does **not** protect or authorize access to admin routes; server-side authentication is still pending.
- [x] `public/logo.png` (`512×512` PNG) is present and referenced by `Organization.logo` JSON-LD.
- [x] Contact enquiry form initializes empty for SSR hydration safety and synchronizes `?project=<slug>` after hydration in `useEffect`.
- [x] The contact form's automated test verifies it shows “Online enquiry is not configured yet” and does not report a successful submission when Supabase is absent. No live enquiry was submitted during this review.
- [x] `/admin/login` says “Owner sign-in unavailable,” explains it does not accept or verify credentials, and has no email/password inputs. The dashboard displays “Preview · Authentication not connected.” No fake authentication or client-side-only access control has been introduced.
- [ ] Verify both non-trailing-slash (`/projects`) and trailing-slash (`/projects/`) URLs on a real Cloudflare Pages preview deploy before production cutover.

## Preview limitations — do not present as production features

- Supabase is unconfigured; both Supabase environment variables are unset.
- Public project content is frontend/local data, with clearly marked demo records; it is not live database content.
- The login flow does not authenticate. Admin routes remain directly accessible and are not protected; they contain preview-only screens and sample figures.
- Project management and business settings do not persist to Supabase.
- Image uploads and private-document access are not implemented. The migration does not define Storage object policies.
- Enquiry submissions are not persisted. Do not collect real customer information with this preview.
- The migration/RLS setup still needs a security review and complete policies before connecting a live backend.

## Cloudflare Pages configuration

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Production branch | `main` (after the reviewed branch is merged) |
| Root directory | Repository root (`/`, or blank if the dashboard uses blank for root) |
| Build command | `npm run build` |
| Build output | `dist` |
| Build environment | `NODE_VERSION=24` |
| Supabase variables | Leave `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` unset for this preview |

## Exact next steps

1. Review the current diff and make a backup branch. The commands below start a separate preview branch so local `main` remains available:

   ```powershell
   git status --short --branch
   git fetch origin
   git branch backup/local-main-before-pages main
   git switch -c cloudflare-preview
   git add -A
   git status --short
   git diff --cached --check
   git diff --cached --name-status
   git diff --cached
   ```

2. Confirm the staged diff contains the intended project files only. `.env.example` is safe to include; real `.env` files should be ignored. If any path is unexpected, unstage that specific path with `git restore --staged <path>` and inspect again.
3. Commit the reviewed local preview work and merge the GitHub main history without overwriting either root history:

   ```powershell
   git commit -m "Prepare Keshav Projects frontend for Cloudflare Pages"
   git merge --no-ff --no-commit --allow-unrelated-histories origin/main
   ```

   If Git reports conflicts, inspect `git status` and `git diff --name-only --diff-filter=U`, resolve the files manually (the README may conflict), stage the resolved files, and commit the merge:

   ```powershell
   git add README.md
   git diff --cached --check
   git commit -m "Merge GitHub main into Cloudflare preview branch"
   ```

   If additional paths conflict, stage each resolved path as well. Stop if anything unexpected is staged or the resolution is unclear.
4. Rerun `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build`; check `git status --short --branch` and `git log --graph --oneline --decorate -8`.
5. After reviewing the result, you may publish the separate branch and open a GitHub pull request targeting `main`:

   ```powershell
   git push -u origin cloudflare-preview
   ```

   This is a command for you to run after review; it was **not** run here. Do not force-push or push the current local `main` directly. Merge the reviewed pull request through GitHub.
6. Connect the GitHub repository in Cloudflare Pages and apply the settings above. Keep Supabase unset. Confirm the build succeeds, then smoke-test the public routes, phone/WhatsApp targets, enquiry-unconfigured notice, and visible admin-preview warnings before sharing the preview.

No Cloudflare deployment has been created or claimed as successful.