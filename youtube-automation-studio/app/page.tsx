import Link from "next/link";
import {
  Clapperboard,
  PenLine,
  Mic,
  Image as ImageIcon,
  Scissors,
  Upload,
  ArrowRight,
} from "lucide-react";

const STAGES = [
  { icon: PenLine, title: "Script", body: "Turn a topic and keyword list into a paced, hook-first script." },
  { icon: Mic, title: "Voiceover", body: "Send the script to a voice, get back a timed narration track." },
  { icon: ImageIcon, title: "Visuals", body: "Break the script into scenes and generate a shot for each beat." },
  { icon: Scissors, title: "Assembly", body: "Sync voice, visuals, captions, and music onto one timeline." },
  { icon: Upload, title: "Export", body: "Render the final file and push it straight to a connected channel." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <header className="h-16 flex items-center justify-between px-6 md:px-10 border-b border-hairline">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-signal/15 flex items-center justify-center">
            <Clapperboard size={18} className="text-signal" />
          </div>
          <span className="font-display font-bold text-[15px] tracking-tight">Reel Forge</span>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 rounded-md bg-signal text-white text-[13px] font-medium px-3.5 py-2 hover:bg-signal/90 transition-colors"
        >
          Open studio
          <ArrowRight size={14} />
        </Link>
      </header>

      <section className="px-6 md:px-10 pt-20 pb-16 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1 text-[12px] font-mono text-text-secondary mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse-rec" />
          idea → published, one pass
        </div>
        <h1 className="font-display font-bold text-4xl md:text-6xl leading-[1.05] tracking-tight max-w-3xl">
          One topic in.
          <br />
          One finished video out.
        </h1>
        <p className="mt-6 text-[15px] md:text-base text-text-secondary max-w-xl leading-relaxed">
          Reel Forge runs the full production line for a YouTube automation
          channel — script, voiceover, visuals, editing, and publishing —
          on a single timeline you can inspect at every frame.
        </p>
        <div className="mt-8 flex items-center gap-3">
          <Link
            href="/projects/new"
            className="inline-flex items-center gap-1.5 rounded-md bg-signal text-white text-[13.5px] font-medium px-4 py-2.5 hover:bg-signal/90 transition-colors"
          >
            Start a project
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-md border border-hairline text-[13.5px] font-medium px-4 py-2.5 text-text-secondary hover:text-text-primary hover:border-text-faint transition-colors"
          >
            View demo studio
          </Link>
        </div>
      </section>

      <section className="px-6 md:px-10 pb-24 max-w-5xl mx-auto">
        <div className="rounded-lg border border-hairline bg-surface overflow-hidden">
          <div className="sprocket-rail" />
          <div className="grid md:grid-cols-5">
            {STAGES.map((s, i) => (
              <div
                key={s.title}
                className="p-5 border-r last:border-r-0 border-hairline"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[11px] font-mono text-text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <s.icon size={15} className="text-signal" />
                </div>
                <p className="text-[13.5px] font-medium mb-1.5">{s.title}</p>
                <p className="text-[12.5px] text-text-secondary leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
          <div className="sprocket-rail" />
        </div>
        <p className="mt-4 text-[12px] text-text-faint font-mono">
          Voiceover, image/video, and publishing stages ship with placeholder
          output until you connect your own provider keys in Settings.
        </p>
      </section>
    </div>
  );
}
