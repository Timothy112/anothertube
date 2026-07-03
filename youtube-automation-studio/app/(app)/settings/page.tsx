"use client";

import { useState } from "react";
import { KeyRound, Check } from "lucide-react";

const INTEGRATIONS = [
  {
    key: "llm",
    name: "Script generation (LLM)",
    provider: "Anthropic Claude API",
    description: "Powers the Script stage of the pipeline.",
    placeholder: "sk-ant-...",
  },
  {
    key: "tts",
    name: "Voiceover (TTS)",
    provider: "ElevenLabs / Azure / OpenAI TTS",
    description: "Powers the Voiceover stage.",
    placeholder: "eleven-...",
  },
  {
    key: "media",
    name: "Image & video generation",
    provider: "Runway / Pika / Stable Diffusion",
    description: "Powers the Visuals stage.",
    placeholder: "sd-...",
  },
  {
    key: "youtube",
    name: "YouTube Data API",
    provider: "Google Cloud OAuth client",
    description: "Powers channel connections and publishing.",
    placeholder: "client_id & client_secret",
  },
];

export default function SettingsPage() {
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [values, setValues] = useState<Record<string, string>>({});

  function handleSave(key: string) {
    setSaved((s) => ({ ...s, [key]: true }));
  }

  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto">
      <div className="mb-7">
        <h1 className="font-display font-bold text-2xl tracking-tight">Settings</h1>
        <p className="text-[13px] text-text-secondary mt-1">
          Connect the providers behind each pipeline stage. Keys are used
          server-side only — see the README for wiring instructions.
        </p>
      </div>

      <div className="space-y-4">
        {INTEGRATIONS.map((item) => (
          <div key={item.key} className="rounded-lg border border-hairline bg-surface p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-[13.5px] font-medium">{item.name}</p>
                <p className="text-[12px] text-text-faint font-mono mt-0.5">{item.provider}</p>
              </div>
              {saved[item.key] && (
                <span className="inline-flex items-center gap-1 text-[11.5px] text-encode">
                  <Check size={13} />
                  Saved
                </span>
              )}
            </div>
            <p className="text-[12.5px] text-text-secondary mb-3">{item.description}</p>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <KeyRound
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-faint"
                />
                <input
                  type="password"
                  value={values[item.key] ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, [item.key]: e.target.value }))}
                  placeholder={item.placeholder}
                  className="w-full bg-raised border border-hairline rounded-md pl-9 pr-3 py-2.5 text-[13px] font-mono placeholder:text-text-faint outline-none focus:border-signal/60"
                />
              </div>
              <button
                onClick={() => handleSave(item.key)}
                className="rounded-md border border-hairline px-4 text-[12.5px] font-medium text-text-secondary hover:text-text-primary hover:border-text-faint transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-lg border border-hairline bg-surface p-4">
        <p className="text-[12.5px] font-medium text-text-secondary mb-1">Where these are used</p>
        <p className="text-[12.5px] text-text-secondary leading-relaxed">
          Each stage of the pipeline in{" "}
          <code className="font-mono text-text-primary">lib/mockPipeline.ts</code> has a marked
          integration point. Move the actual API calls into server-side route handlers
          (e.g. <code className="font-mono text-text-primary">app/api/generate-script/route.ts</code>)
          so these keys never reach the browser.
        </p>
      </div>
    </div>
  );
}
