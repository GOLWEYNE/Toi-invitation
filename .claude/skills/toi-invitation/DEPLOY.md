# One-time setup (Supabase + Vercel)

Do this once. After it, each new invitation is just `publish-event.mjs`.

1. **Supabase**: create a project at supabase.com (region close to Kazakhstan, e.g. Frankfurt).
   SQL editor → paste and run `schema.sql`. It creates the tables, the locked-down RLS, and the public `media` bucket.
   Project Settings → API: copy the Project URL and the `service_role` key (secret: server only, never in the browser).
2. **Vercel**: `npm i -g vercel@latest`, then in `template/`: `vercel link` (new project, e.g. `toi-invite`).
   Add env vars (Production + Preview):
   `vercel env add SUPABASE_URL`, `vercel env add SUPABASE_SERVICE_ROLE_KEY`, `vercel env add IP_SALT` (any random text),
   `vercel env add SITE_URL` (e.g. `https://toi-invite.vercel.app`).
   Deploy: `vercel deploy --prod`.
3. **Local publishing**: create `template/.env.local` with the same four values (it is git-ignored).
4. Optional custom domain: Vercel project → Domains. Then update `SITE_URL` in both places and redeploy.

Without Supabase the app only works locally (the local store writes `template/.data/db.json`; Vercel's disk is read-only).

## Updating the app (after setup)
The Vercel project is connected to GitHub with Root Directory `.claude/skills/toi-invitation/template`.
Every push to `main` deploys to production automatically: commit and `git push`, no `vercel deploy` needed.
New invitations never need a deploy: only `publish-event.mjs`.
