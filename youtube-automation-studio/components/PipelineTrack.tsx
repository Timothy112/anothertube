"use client";

import { PipelineStageKey, StageStatus } from "@/lib/types";
import { Check } from "lucide-react";

const STAGES: { key: PipelineStageKey; label: string }[] = [
  { key: "idea", label: "Idea" },
  { key: "script", label: "Script" },
  { key: "voiceover", label: "Voiceover" },
  { key: "visuals", label: "Visuals" },
  { key: "assembly", label: "Assembly" },
  { key: "export", label: "Export" },
];

export default function PipelineTrack({
  current,
  onSelect,
}: {
  current: PipelineStageKey;
  onSelect?: (key: PipelineStageKey) => void;
}) {
  const currentIndex = STAGES.findIndex((s) => s.key === current);

  const statusFor = (i: number): StageStatus =>
    i < currentIndex ? "complete" : i === currentIndex ? "active" : "pending";

  return (
    <div className="rounded-lg border border-hairline bg-surface overflow-hidden">
      <div className="sprocket-rail" />
      <div className="grid grid-cols-6">
        {STAGES.map((stage, i) => {
          const status = statusFor(i);
          const clickable = !!onSelect && status !== "pending";
          return (
            <button
              key={stage.key}
              disabled={!clickable}
              onClick={() => clickable && onSelect?.(stage.key)}
              className={`relative flex flex-col items-center gap-2 py-4 border-r last:border-r-0 border-hairline transition-colors ${
                status === "active" ? "bg-raised" : "bg-transparent"
              } ${clickable ? "cursor-pointer hover:bg-raised/70" : "cursor-default"}`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-mono border ${
                  status === "complete"
                    ? "bg-encode/15 border-encode text-encode"
                    : status === "active"
                    ? "bg-signal/15 border-signal text-signal"
                    : "bg-transparent border-hairline text-text-faint"
                }`}
              >
                {status === "complete" ? (
                  <Check size={12} />
                ) : (
                  <span className={status === "active" ? "animate-pulse-rec" : ""}>
                    {i + 1}
                  </span>
                )}
              </span>
              <span
                className={`text-[12px] font-medium ${
                  status === "pending" ? "text-text-faint" : "text-text-primary"
                }`}
              >
                {stage.label}
              </span>
            </button>
          );
        })}
      </div>
      <div className="sprocket-rail" />
    </div>
  );
}
