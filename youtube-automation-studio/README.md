# Reel Forge — YouTube automation studio

A full pipeline UI for a YouTube automation operation: idea → script →
voiceover → visuals → assembly → export/publish. Built with Next.js 14
(App Router), TypeScript, and Tailwind CSS.

This is a **working front end with a mock pipeline engine**. Every
generation stage runs on placeholder logic with a simulated delay, so you
can build, demo, and test the full flow before connecting paid APIs.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/
  page.tsx                  Landing page
  (app)/                    Authenticated app shell (sidebar + top bar)
    dashboard/               Overview: active projects, channels, stats
    projects/                Projects list
    projects/new/            The pipeline wizard (core feature)
    projects/[id]/           Read-only project detail view
    channels/                Connect/manage YouTube channels
    analytics/                Performance charts (recharts)
    settings/                 API key integration points
components/                 Sidebar, TopBar, PipelineTrack, cards, etc.
lib/
  types.ts                  Shared domain types
  mockData.ts                Demo projects/channels
  mockPipeline.ts             Mock generation functions — see below
```

## Wiring in real providers

Open `lib/mockPipeline.ts`. Each function (`generateScript`,
`generateVoiceover`, `generateScenes`, `assembleTimeline`,
`publishToYouTube`) has a `// TODO real integration` comment describing
exactly what to call:

| Stage      | Suggested provider                                  |
|------------|-------------------------------------------------------|
| Script     | Anthropic Claude API / any LLM chat completion        |
| Voiceover  | ElevenLabs, Azure Neural TTS, or OpenAI TTS            |
| Visuals    | An image model (diffusion API) or text-to-video model (Runway, Pika, Luma) |
| Assembly   | A render worker (ffmpeg) or hosted API (Shotstack, Creatomate) |
| Publish    | YouTube Data API v3 (`videos.insert`, OAuth2)          |

**Keep all provider API keys server-side.** Add Next.js route handlers
under `app/api/*/route.ts` that call the provider and return only the
result to the client — never expose secret keys in client components.
The Settings page (`app/(app)/settings/page.tsx`) is where a user would
enter these keys; persist them to your own encrypted store rather than
browser storage.

## Design system

- Colors, type, and the film-strip motif are defined in
  `tailwind.config.ts` and `app/globals.css`.
- The signature `PipelineTrack` component renders every stage as a frame
  on a sprocketed film strip — the visual through-line for the whole app.
