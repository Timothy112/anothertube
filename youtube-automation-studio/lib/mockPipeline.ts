import { Scene } from "./types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 * MOCK PIPELINE ENGINE
 *
 * Every function below simulates one stage of the production pipeline with
 * a network-like delay and placeholder output, so the full UI flow can be
 * built, demoed, and tested before any paid API keys are wired up.
 *
 * Each function has a "// TODO real integration" block showing exactly what
 * to swap in. Nothing here calls an external service.
 * ─────────────────────────────────────────────────────────────────────────
 */

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export interface ScriptResult {
  title: string;
  hook: string;
  body: string;
  wordCount: number;
  estimatedDurationSec: number;
}

export async function generateScript(
  topic: string,
  keywords: string[],
  tone: string
): Promise<ScriptResult> {
  await delay(1600);

  // TODO real integration:
  // Call your LLM provider's chat/completions endpoint (e.g. the Anthropic
  // Messages API) server-side with a prompt built from `topic`, `keywords`,
  // and `tone`. Keep the API key on the server (route handler / edge
  // function) — never ship it to the client.
  const hook = `What if everything you knew about "${topic}" was only half the story?`;
  const body = [
    `Today we're breaking down ${topic}, and why it matters more than most people realize.`,
    `Let's start with the basics. ${keywords[0] ?? "This topic"} shapes far more of your day-to-day than you'd expect, and understanding it puts you ahead of almost everyone watching this.`,
    `Here's the first thing that surprised me: the common advice around ${topic} is usually incomplete. There's a second layer most creators skip entirely.`,
    `So let's go one level deeper. ${keywords[1] ?? "The key detail"} changes the entire calculation, and once you see it, you can't unsee it.`,
    `Now here's how to actually apply this. Three steps, in order, starting with the one people get wrong first.`,
    `If you found this useful, the next video in this series goes even further — make sure you're subscribed so you don't miss it.`,
  ].join("\n\n");

  const wordCount = (hook + " " + body).split(/\s+/).length;
  return {
    title: topic,
    hook,
    body,
    wordCount,
    estimatedDurationSec: Math.round(wordCount / 2.5), // ~150 wpm speaking pace
  };
}

export interface VoiceoverResult {
  voiceName: string;
  durationSec: number;
  waveform: number[];
}

export async function generateVoiceover(
  script: string,
  voiceName: string
): Promise<VoiceoverResult> {
  await delay(2000);

  // TODO real integration:
  // POST the script text to a TTS provider (ElevenLabs, PlayHT, Azure
  // Neural TTS, OpenAI TTS). Store the returned audio file (mp3/wav) in
  // object storage and save its URL + duration on the project record.
  const words = script.split(/\s+/).length;
  const durationSec = Math.round(words / 2.5);
  const waveform = Array.from({ length: 64 }, () => 0.15 + Math.random() * 0.85);

  return { voiceName, durationSec, waveform };
}

export async function generateScenes(script: string, sceneCount = 6): Promise<Scene[]> {
  await delay(1800);

  // TODO real integration:
  // 1. Use an LLM to split the script into `sceneCount` beats and derive an
  //    image/video generation prompt for each beat.
  // 2. Send each prompt to an image model (e.g. a diffusion API) or a
  //    text-to-video model (e.g. Runway, Pika, Luma) to generate the asset.
  // 3. Download/store the resulting media and attach its URL to the scene.
  const sentences = script
    .split(/\n+/)
    .flatMap((p) => p.split(/(?<=[.!?])\s+/))
    .filter(Boolean);

  const perScene = Math.max(1, Math.ceil(sentences.length / sceneCount));
  const scenes: Scene[] = [];

  for (let i = 0; i < sceneCount; i++) {
    const chunk = sentences.slice(i * perScene, i * perScene + perScene).join(" ");
    if (!chunk && i > 0) break;
    scenes.push({
      id: `scene-${i + 1}`,
      index: i + 1,
      text: chunk || "Closing call-to-action beat.",
      visualPrompt: `Cinematic establishing shot illustrating: "${(chunk || "the video's closing message").slice(0, 90)}"`,
      durationSec: 6 + Math.round(Math.random() * 4),
      hue: (i * 47 + 20) % 360,
    });
  }
  return scenes;
}

export interface AssemblyResult {
  totalDurationSec: number;
  captionsGenerated: boolean;
  musicBed: string;
}

export async function assembleTimeline(scenes: Scene[]): Promise<AssemblyResult> {
  await delay(2200);

  // TODO real integration:
  // Send the voiceover track, generated scene assets, and caption file to a
  // programmatic video-editing service (e.g. an ffmpeg render worker or a
  // hosted API like Shotstack/Creatomate) to composite the final MP4.
  const totalDurationSec = scenes.reduce((sum, s) => sum + s.durationSec, 0);
  return {
    totalDurationSec,
    captionsGenerated: true,
    musicBed: "Ambient Lo-fi — Bed 04",
  };
}

export async function publishToYouTube(): Promise<{ ok: boolean; message: string }> {
  await delay(1200);
  // TODO real integration:
  // Use the YouTube Data API v3 `videos.insert` endpoint with an OAuth2
  // token scoped to youtube.upload, obtained via the channel connection
  // flow on the Channels page.
  return {
    ok: false,
    message:
      "Connect a YouTube account with a valid Data API key in Settings to enable publishing.",
  };
}
