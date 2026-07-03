export type PipelineStageKey =
  | "idea"
  | "script"
  | "voiceover"
  | "visuals"
  | "assembly"
  | "export";

export type StageStatus = "pending" | "active" | "complete";

export interface Scene {
  id: string;
  index: number;
  text: string;
  visualPrompt: string;
  durationSec: number;
  hue: number;
}

export interface ProjectSummary {
  id: string;
  title: string;
  niche: string;
  channel: string;
  status: "Drafting" | "Voicing" | "Rendering" | "Ready to publish" | "Published";
  stage: PipelineStageKey;
  updatedAt: string;
  durationEstimate: string;
  thumbnailHue: number;
}

export interface Channel {
  id: string;
  name: string;
  handle: string;
  niche: string;
  subscribers: string;
  videosQueued: number;
  connected: boolean;
  hue: number;
}
