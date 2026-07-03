import { channels } from "@/lib/mockData";
import { Plus, ExternalLink } from "lucide-react";

export default function ChannelsPage() {
  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl tracking-tight">Channels</h1>
          <p className="text-[13px] text-text-secondary mt-1">
            Connect the YouTube accounts this studio publishes to.
          </p>
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-md bg-signal text-white text-[13px] font-medium px-3.5 py-2 hover:bg-signal/90 transition-colors">
          <Plus size={15} />
          Connect channel
        </button>
      </div>

      <div className="space-y-3">
        {channels.map((c) => (
          <div
            key={c.id}
            className="flex items-center gap-4 rounded-lg border border-hairline bg-surface p-4"
          >
            <span
              className="w-11 h-11 rounded-md shrink-0"
              style={{ background: `hsl(${c.hue} 55% 30%)` }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-[13.5px] font-medium">{c.name}</p>
                <span className="text-[11.5px] text-text-faint font-mono">{c.handle}</span>
              </div>
              <p className="text-[12px] text-text-secondary mt-0.5">
                {c.niche} · {c.subscribers} subscribers · {c.videosQueued} queued
              </p>
            </div>
            <span
              className={`text-[11.5px] font-medium rounded px-2 py-1 shrink-0 ${
                c.connected ? "bg-encode/15 text-encode" : "bg-hairline text-text-secondary"
              }`}
            >
              {c.connected ? "Connected" : "Needs reauth"}
            </span>
            <button className="w-8 h-8 rounded-md border border-hairline flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-text-faint transition-colors shrink-0">
              <ExternalLink size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-lg border border-hairline bg-surface p-4">
        <p className="text-[12.5px] font-medium text-text-secondary mb-1">
          About channel connections
        </p>
        <p className="text-[12.5px] text-text-secondary leading-relaxed">
          Connecting a channel authorizes Reel Forge to upload finished renders on
          your behalf through the YouTube Data API. Set up OAuth credentials in
          Settings before adding a new channel here.
        </p>
      </div>
    </div>
  );
}
