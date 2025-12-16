# Chatbot_java_and_other_languages

This repository is a minimal Next.js chatbot demo that uses OpenAI (server-side) and NextAuth (Credentials provider) for a simple sign-in flow.

Important: Do NOT commit real API keys. This project includes a `.env.example` and `.gitignore`. A local `.env.local` file may be present for convenience but should not be committed.

Files added
- `pages/index.jsx` — main chat UI (requires sign-in)
- `pages/signin.jsx`, `pages/signout.jsx`, `pages/logout.jsx`, `pages/profile.jsx` — auth pages
- `pages/api/auth/[...nextauth].js` — NextAuth configuration (credentials provider)
- `pages/api/chat.js` — server-side proxy to OpenAI's Chat Completions
- `.env.example` and `.env.local` (local, ignored)

Quick start

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env.local` and add your real `OPENAI_API_KEY` and set `NEXTAUTH_SECRET`:

```bash
cp .env.example .env.local
# edit .env.local and paste your OPENAI_API_KEY
```

3. Start the dev server:

```bash
npm run dev
```

4. Open http://localhost:3000. Sign in using the demo credentials:

- username: `demo`
- password: `password`

Notes and next steps
- This is a demo. For production replace the Credentials provider with OAuth or a DB-backed NextAuth configuration. Add proper rate limiting, input sanitization, and monitoring.
- The provided OpenAI key (if saved in `.env.local`) stays local only — do not commit it to source control.

Storing secrets (recommended)

Use your hosting or CI secret storage instead of committing keys. Recommended places:

- GitHub repository secrets: Repository -> Settings -> Secrets and variables -> Actions -> New repository secret. Name it `OPENAI_API_KEY`.
- Vercel / Netlify / Render environment variables: set in the project settings dashboard.

How the repo uses secrets

- This project reads `process.env.OPENAI_API_KEY` server-side in `pages/api/chat.js`.
- CI workflow (`.github/workflows/ci.yml`) references the repo secret `OPENAI_API_KEY` so builds and tests can access it without exposing the value.

If you added your key to `.env.local` earlier, delete that file and rotate the key if it was pushed to a remote.

CI smoke test

The repository includes a lightweight smoke test (`scripts/smoke.js`) that calls OpenAI with a tiny prompt. The CI workflow will run it when `OPENAI_API_KEY` is set as a repository secret. This helps validate the key and basic connectivity. The script is conservative (low max_tokens) but will consume small amounts of quota when executed.