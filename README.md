# HaBorer (הבורר)

An AI judge that settles arguments between two people. The whole UI is in Hebrew (RTL). State your case, upload evidence, and let an impartial (and slightly cynical) AI pick exactly one winner — no ties.

**Live:** https://app-phi-inky-80.vercel.app — deployed on Vercel, no setup needed to just use it.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS for the red-vs-blue "duel" UI, laid out RTL
- Framer Motion for the loading/results animations
- Web Speech API (Hebrew, `he-IL`) for mic dictation on each side
- `@google/genai` calling Gemini (multimodal, structured JSON output) as the judge

## Run it locally with Docker (nothing installed on your PC except Docker itself)

The only local prerequisite is [Docker Desktop](https://www.docker.com/products/docker-desktop/) running. Node, npm, and every dependency live inside the container image — none of it touches your machine.

```powershell
.\scripts\start.ps1
```

This builds the image, starts the container, waits for the app to respond, and opens it in Chrome at http://localhost:3300 (falls back to your default browser if Chrome isn't found in the usual install paths). Port 3300 was chosen instead of the more common 3000 to avoid clashing with other local containers — override it with `-Port` if 3300 is also taken. The first run will prompt you to fill in `.env.local` with your `GEMINI_API_KEY` (copied from `.env.local.example`) — add the key and run `.\scripts\start.ps1` again.

To kill the container when you're done:

```powershell
.\scripts\stop.ps1
```

Useful extras:

```powershell
.\scripts\start.ps1 -NoBrowser      # build + run without launching a browser
.\scripts\start.ps1 -Port 8080      # publish on a different host port
docker compose logs -f              # tail the app's logs
docker compose ps                   # check container status
```

## Redeploying to Vercel

The project is already linked to a Vercel project (`.vercel/project.json`). To ship a change to the live URL, install the [Vercel CLI](https://vercel.com/docs/cli) and run `vercel deploy --prod` from the project root (or ask for it to be redeployed).

## Run it locally instead (requires Node.js 18.18+/20+)

```bash
npm install
cp .env.local.example .env.local
# then put your key in .env.local:
# GEMINI_API_KEY=...
npm run dev
```

Open http://localhost:3000.

## How it works

1. Each side types (or dictates via the mic button, using the browser's `SpeechRecognition` API set to `he-IL`) their version of events into `ArgumentSide`.
2. The central `QuestionInput` sits in a true middle grid column between the two sides and captures what's actually being argued about.
3. `EvidenceUpload` lets either side drag-and-drop screenshots/receipts; images are read client-side and base64-encoded.
4. On "תנו לבורר להכריע", the client POSTs `{ question, redArgument, blueArgument, images }` to `POST /api/judge`.
5. The API route ([src/app/api/judge/route.ts](src/app/api/judge/route.ts)) sends the text + images to Gemini with a strict Hebrew judge system prompt (see [src/lib/prompt.ts](src/lib/prompt.ts)) that forces a single winner and a schema-constrained JSON verdict (`responseSchema`, not just prompted formatting).
6. The UI shows an animated boxer + cycling cynical Hebrew loading lines while it waits, then transitions to a full-screen results view where the winner's color (red or blue) takes over, with a headline verdict and a structured breakdown of why the winner was right and the loser was wrong.

## Notes / things to double check once you can run it

- The mic button uses `webkitSpeechRecognition`/`SpeechRecognition`, which is currently Chrome/Edge-only; it degrades to disabled (with a tooltip) elsewhere.
- The judge model is pinned to `gemini-3.5-flash` in [src/app/api/judge/route.ts](src/app/api/judge/route.ts). The rolling `gemini-flash-latest` alias was tried first but returned intermittent 503s specifically on schema-constrained (`responseSchema`) requests during testing — pinning to a concrete version avoided that and is also what Google recommends for predictable behavior anyway.
- Get a `GEMINI_API_KEY` from [Google AI Studio](https://aistudio.google.com/apikey) — unlike the Anthropic Console, it doesn't require setting up billing first; there's a real free tier for Flash-tier models.
- The Docker image is built with Next.js's `output: "standalone"` mode ([next.config.mjs](next.config.mjs)), so the runtime image only ships the compiled server and the production deps it actually needs — no dev tooling, no source maps for the whole repo.
- `.env.local` is passed into the container via `env_file` in [docker-compose.yml](docker-compose.yml); it's never baked into the image itself, so rotating the API key for local Docker just means editing that file and re-running `.\scripts\start.ps1`. For the live Vercel deployment, the key is stored separately as a Vercel environment variable (`vercel env`).
- The layout is responsive down to small phone widths (tested at 375px/390px viewports) — the argument/question grid stacks to a single column, the results headline shrinks, and the loading screen's two fighters shrink below the `sm` breakpoint.
- The Docker `HEALTHCHECK` hits `http://127.0.0.1:3000/` rather than `http://localhost:3000/` — Alpine resolves `localhost` to `::1` (IPv6) first, but the Next.js server only binds IPv4, so using the hostname made the container falsely report "unhealthy" even though it was serving requests fine the whole time.
