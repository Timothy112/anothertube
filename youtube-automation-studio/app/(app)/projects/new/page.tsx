"use client";

import { useState } from "react";
import { Loader2, Sparkles, Play, RefreshCw, ArrowRight, Upload, Youtube } from "lucide-react";
import PipelineTrack from "@/components/PipelineTrack";
import { PipelineStageKey, Scene } from "@/lib/types";
import {
  generateScript,
  generateVoiceover,
  generateScenes,
  assembleTimeline,
  publishToYouTube,
  ScriptResult,
  VoiceoverResult,
  AssemblyResult,
} from "@/lib/mockPipeline";

const VOICES = ["Aria — warm, conversational", "Corvus — deep, documentary", "Lume — upbeat, energetic"];
const NICHES = ["Personal finance", "History", "Cooking", "Space & science", "Philosophy", "Tech"];

export default function NewProjectPage() {
  const [stage, setStage] = useState<PipelineStageKey>("idea");
  const [loading, setLoading] = useState(false);

  const [topic, setTopic] = useState("");
  const [niche, setNiche] = useState(NICHES[0]);
  const [keywordInput, setKeywordInput] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [tone, setTone] = useState("Confident and clear");

  const [script, setScript] = useState<ScriptResult | null>(null);
  const [voice, setVoice] = useState(VOICES[0]);
  const [voiceover, setVoiceover] = useState<VoiceoverResult | null>(null);
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [assembly, setAssembly] = useState<AssemblyResult | null>(null);
  const [publishMsg, setPublishMsg] = useState<string | null>(null);

  function addKeyword() {
    const v = keywordInput.trim();
    if (v && !keywords.includes(v)) setKeywords([...keywords, v]);
    setKeywordInput("");
  }

  async function handleGenerateScript() {
    setLoading(true);
    const result = await generateScript(topic || "your topic", keywords, tone);
    setScript(result);
    setLoading(false);
    setStage("script");
  }

  async function handleGenerateVoiceover() {
    if (!script) return;
    setLoading(true);
    const result = await generateVoiceover(script.hook + " " + script.body, voice);
    setVoiceover(result);
    setLoading(false);
    setStage("voiceover");
  }

  async function handleGenerateVisuals() {
    if (!script) return;
    setLoading(true);
    const result = await generateScenes(script.hook + "\n" + script.body, 6);
    setScenes(result);
    setLoading(false);
    setStage("visuals");
  }

  async function handleAssemble() {
    setLoading(true);
    const result = await assembleTimeline(scenes);
    setAssembly(result);
    setLoading(false);
    setStage("assembly");
  }

  function goToExport() {
    setStage("export");
  }

  async function handlePublish() {
    setLoading(true);
    const res = await publishToYouTube();
    setPublishMsg(res.message);
    setLoading(false);
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl tracking-tight">New project</h1>
        <p className="text-[13px] text-text-secondary mt-1">
          Run the topic through every stage of the line, one frame at a time.
        </p>
      </div>

      <div className="mb-8">
        <PipelineTrack
          current={stage}
          onSelect={(k) => setStage(k)}
        />
      </div>

      {/* STAGE: IDEA */}
      {stage === "idea" && (
        <div className="rounded-lg border border-hairline bg-surface p-6 space-y-5">
          <div>
            <label className="text-[12.5px] font-medium text-text-secondary block mb-1.5">
              Video topic
            </label>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. 7 passive income ideas that actually work in 2026"
              className="w-full bg-raised border border-hairline rounded-md px-3 py-2.5 text-[13.5px] placeholder:text-text-faint focus:border-signal/60 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[12.5px] font-medium text-text-secondary block mb-1.5">
                Niche
              </label>
              <select
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="w-full bg-raised border border-hairline rounded-md px-3 py-2.5 text-[13.5px] outline-none focus:border-signal/60"
              >
                {NICHES.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[12.5px] font-medium text-text-secondary block mb-1.5">
                Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full bg-raised border border-hairline rounded-md px-3 py-2.5 text-[13.5px] outline-none focus:border-signal/60"
              >
                <option>Confident and clear</option>
                <option>Warm and conversational</option>
                <option>Fast-paced and punchy</option>
                <option>Calm and documentary</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[12.5px] font-medium text-text-secondary block mb-1.5">
              Target keywords
            </label>
            <div className="flex gap-2 mb-2">
              <input
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addKeyword();
                  }
                }}
                placeholder="Add a keyword and press Enter"
                className="flex-1 bg-raised border border-hairline rounded-md px-3 py-2.5 text-[13.5px] placeholder:text-text-faint focus:border-signal/60 outline-none"
              />
              <button
                onClick={addKeyword}
                className="rounded-md border border-hairline px-3 text-[13px] text-text-secondary hover:text-text-primary hover:border-text-faint"
              >
                Add
              </button>
            </div>
            {keywords.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {keywords.map((k) => (
                  <span
                    key={k}
                    className="text-[12px] font-mono bg-raised border border-hairline rounded px-2 py-1 text-text-secondary"
                  >
                    {k}
                  </span>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleGenerateScript}
            disabled={loading || !topic}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-signal text-white text-[13.5px] font-medium py-3 hover:bg-signal/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {loading ? "Writing script…" : "Generate script"}
          </button>
        </div>
      )}

      {/* STAGE: SCRIPT */}
      {stage === "script" && script && (
        <div className="rounded-lg border border-hairline bg-surface p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[14px] font-medium">{script.title}</p>
              <p className="text-[12px] text-text-faint font-mono mt-0.5">
                {script.wordCount} words · ~{Math.round(script.estimatedDurationSec / 60)} min spoken
              </p>
            </div>
            <button
              onClick={handleGenerateScript}
              className="inline-flex items-center gap-1.5 text-[12.5px] text-text-secondary hover:text-text-primary"
            >
              <RefreshCw size={13} />
              Regenerate
            </button>
          </div>

          <div>
            <label className="text-[12.5px] font-medium text-text-secondary block mb-1.5">
              Hook
            </label>
            <textarea
              value={script.hook}
              onChange={(e) => setScript({ ...script, hook: e.target.value })}
              rows={2}
              className="w-full bg-raised border border-hairline rounded-md px-3 py-2.5 text-[13.5px] leading-relaxed outline-none focus:border-signal/60 resize-none"
            />
          </div>
          <div>
            <label className="text-[12.5px] font-medium text-text-secondary block mb-1.5">
              Body
            </label>
            <textarea
              value={script.body}
              onChange={(e) => setScript({ ...script, body: e.target.value })}
              rows={10}
              className="w-full bg-raised border border-hairline rounded-md px-3 py-2.5 text-[13.5px] leading-relaxed outline-none focus:border-signal/60 resize-none"
            />
          </div>

          <div>
            <label className="text-[12.5px] font-medium text-text-secondary block mb-1.5">
              Voice
            </label>
            <select
              value={voice}
              onChange={(e) => setVoice(e.target.value)}
              className="w-full bg-raised border border-hairline rounded-md px-3 py-2.5 text-[13.5px] outline-none focus:border-signal/60"
            >
              {VOICES.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleGenerateVoiceover}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-signal text-white text-[13.5px] font-medium py-3 hover:bg-signal/90 disabled:opacity-40 transition-colors"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
            {loading ? "Recording narration…" : "Generate voiceover"}
          </button>
        </div>
      )}

      {/* STAGE: VOICEOVER */}
      {stage === "voiceover" && voiceover && (
        <div className="rounded-lg border border-hairline bg-surface p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[14px] font-medium">{voiceover.voiceName.split(" — ")[0]}</p>
              <p className="text-[12px] text-text-faint font-mono mt-0.5">
                {Math.floor(voiceover.durationSec / 60)}:{String(voiceover.durationSec % 60).padStart(2, "0")} narration
              </p>
            </div>
            <button
              onClick={handleGenerateVoiceover}
              className="inline-flex items-center gap-1.5 text-[12.5px] text-text-secondary hover:text-text-primary"
            >
              <RefreshCw size={13} />
              Regenerate
            </button>
          </div>

          <div className="rounded-md bg-raised border border-hairline p-4">
            <div className="flex items-center gap-3 mb-3">
              <button
                disabled
                title="Preview requires a connected TTS API key"
                className="w-9 h-9 rounded-full bg-hairline flex items-center justify-center text-text-faint cursor-not-allowed"
              >
                <Play size={14} />
              </button>
              <div className="flex-1 flex items-end gap-[3px] h-10">
                {voiceover.waveform.map((v, i) => (
                  <span
                    key={i}
                    className="flex-1 bg-signal/50 rounded-sm"
                    style={{ height: `${v * 100}%` }}
                  />
                ))}
              </div>
            </div>
            <p className="text-[11.5px] text-text-faint font-mono">
              Placeholder waveform — connect ElevenLabs / Azure / OpenAI TTS in Settings to render real audio.
            </p>
          </div>

          <button
            onClick={handleGenerateVisuals}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-signal text-white text-[13.5px] font-medium py-3 hover:bg-signal/90 disabled:opacity-40 transition-colors"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
            {loading ? "Breaking script into scenes…" : "Generate visuals"}
          </button>
        </div>
      )}

      {/* STAGE: VISUALS */}
      {stage === "visuals" && scenes.length > 0 && (
        <div className="rounded-lg border border-hairline bg-surface p-6 space-y-5">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-medium">{scenes.length} scenes generated</p>
            <button
              onClick={handleGenerateVisuals}
              className="inline-flex items-center gap-1.5 text-[12.5px] text-text-secondary hover:text-text-primary"
            >
              <RefreshCw size={13} />
              Regenerate all
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {scenes.map((s) => (
              <div key={s.id} className="rounded-md border border-hairline overflow-hidden bg-raised">
                <div
                  className="h-24 flex items-center justify-center relative"
                  style={{
                    background: `linear-gradient(135deg, hsl(${s.hue} 55% 22%), hsl(${s.hue} 40% 10%))`,
                  }}
                >
                  <span className="text-[11px] font-mono text-white/70 absolute top-2 left-2">
                    Scene {s.index}
                  </span>
                  <span className="text-[11px] font-mono text-white/70 absolute bottom-2 right-2">
                    {s.durationSec}s
                  </span>
                </div>
                <div className="p-2.5">
                  <p className="text-[11.5px] text-text-secondary leading-snug line-clamp-3">
                    {s.visualPrompt}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[11.5px] text-text-faint font-mono">
            Placeholder frames — connect an image/video model in Settings to render real scene art.
          </p>

          <button
            onClick={handleAssemble}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-signal text-white text-[13.5px] font-medium py-3 hover:bg-signal/90 disabled:opacity-40 transition-colors"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
            {loading ? "Assembling timeline…" : "Assemble video"}
          </button>
        </div>
      )}

      {/* STAGE: ASSEMBLY */}
      {stage === "assembly" && assembly && (
        <div className="rounded-lg border border-hairline bg-surface p-6 space-y-5">
          <p className="text-[14px] font-medium">
            Timeline assembled — {Math.floor(assembly.totalDurationSec / 60)}:
            {String(assembly.totalDurationSec % 60).padStart(2, "0")} total
          </p>

          <div className="rounded-md border border-hairline overflow-hidden">
            {/* Video track */}
            <div className="flex border-b border-hairline">
              <div className="w-20 shrink-0 px-2 py-2 text-[11px] font-mono text-text-faint bg-raised border-r border-hairline flex items-center">
                Video
              </div>
              <div className="flex-1 flex">
                {scenes.map((s) => (
                  <div
                    key={s.id}
                    className="h-10 border-r border-ink flex items-center justify-center text-[10px] font-mono text-white/60"
                    style={{
                      flex: s.durationSec,
                      background: `hsl(${s.hue} 45% 20%)`,
                    }}
                  >
                    S{s.index}
                  </div>
                ))}
              </div>
            </div>
            {/* Audio track */}
            <div className="flex border-b border-hairline">
              <div className="w-20 shrink-0 px-2 py-2 text-[11px] font-mono text-text-faint bg-raised border-r border-hairline flex items-center">
                Voice
              </div>
              <div className="flex-1 h-10 bg-raised flex items-end gap-[2px] px-2 py-1.5">
                {(voiceover?.waveform ?? []).map((v, i) => (
                  <span key={i} className="flex-1 bg-signal/40 rounded-sm" style={{ height: `${v * 100}%` }} />
                ))}
              </div>
            </div>
            {/* Captions + music track */}
            <div className="flex">
              <div className="w-20 shrink-0 px-2 py-2 text-[11px] font-mono text-text-faint bg-raised border-r border-hairline flex items-center">
                Captions
              </div>
              <div className="flex-1 h-8 bg-raised flex items-center px-2">
                <span className="text-[11px] text-encode font-mono">✓ {assembly.musicBed}</span>
              </div>
            </div>
          </div>

          <button
            onClick={goToExport}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-signal text-white text-[13.5px] font-medium py-3 hover:bg-signal/90 transition-colors"
          >
            <ArrowRight size={16} />
            Continue to export
          </button>
        </div>
      )}

      {/* STAGE: EXPORT */}
      {stage === "export" && (
        <div className="rounded-lg border border-hairline bg-surface p-6 space-y-5">
          <p className="text-[14px] font-medium">Export & publish</p>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[12.5px] font-medium text-text-secondary block mb-1.5">
                Resolution
              </label>
              <select className="w-full bg-raised border border-hairline rounded-md px-3 py-2.5 text-[13.5px] outline-none focus:border-signal/60">
                <option>1080p (1920×1080)</option>
                <option>4K (3840×2160)</option>
                <option>Shorts (1080×1920)</option>
              </select>
            </div>
            <div>
              <label className="text-[12.5px] font-medium text-text-secondary block mb-1.5">
                Format
              </label>
              <select className="w-full bg-raised border border-hairline rounded-md px-3 py-2.5 text-[13.5px] outline-none focus:border-signal/60">
                <option>MP4 (H.264)</option>
                <option>MOV (ProRes)</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 inline-flex items-center justify-center gap-2 rounded-md border border-hairline text-[13.5px] font-medium py-3 text-text-secondary hover:text-text-primary hover:border-text-faint transition-colors">
              <Upload size={16} />
              Download render
            </button>
            <button
              onClick={handlePublish}
              disabled={loading}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-signal text-white text-[13.5px] font-medium py-3 hover:bg-signal/90 disabled:opacity-40 transition-colors"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Youtube size={16} />}
              Publish to YouTube
            </button>
          </div>

          {publishMsg && (
            <div className="rounded-md border border-cue/30 bg-cue/10 px-3 py-2.5 text-[12.5px] text-cue">
              {publishMsg}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
