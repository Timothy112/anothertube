import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectById } from "@/lib/mockData";
import PipelineTrack from "@/components/PipelineTrack";
import { Clock, Youtube, Download } from "lucide-react";

const SCENE_HUES = [18, 205, 42, 260, 150, 320];

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = getProjectById(params.id);
  if (!project) return notFound();

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <Link href="/projects" className="text-[12.5px] text-text-secondary hover:text-text-primary">
          ← All projects
        </Link>
        <div className="flex items-start justify-between mt-2">
          <div>
            <h1 className="font-display font-bold text-2xl tracking-tight max-w-xl">
              {project.title}
            </h1>
            <div className="flex items-center gap-3 mt-2 text-[12.5px] text-text-secondary">
              <span>{project.channel}</span>
              <span className="w-1 h-1 rounded-full bg-hairline" />
              <span>{project.niche}</span>
              <span className="w-1 h-1 rounded-full bg-hairline" />
              <span className="inline-flex items-center gap-1">
                <Clock size={12} />
                {project.durationEstimate}
              </span>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button className="inline-flex items-center gap-1.5 rounded-md border border-hairline text-[12.5px] font-medium px-3 py-2 text-text-secondary hover:text-text-primary hover:border-text-faint transition-colors">
              <Download size={14} />
              Download
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-md bg-signal text-white text-[12.5px] font-medium px-3 py-2 hover:bg-signal/90 transition-colors">
              <Youtube size={14} />
              Publish
            </button>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <PipelineTrack current={project.stage} />
      </div>

      <div className="rounded-lg border border-hairline bg-surface p-6 space-y-6">
        <div>
          <p className="text-[12.5px] font-medium text-text-secondary uppercase tracking-wider mb-2">
            Script excerpt
          </p>
          <p className="text-[13.5px] leading-relaxed text-text-primary">
            What if everything you knew about &ldquo;{project.title.split(":")[0]}&rdquo; was only half
            the story? Today we&apos;re breaking it down, and why it matters more than most people
            realize — starting with the one detail almost every video on this topic skips entirely.
          </p>
        </div>

        <div>
          <p className="text-[12.5px] font-medium text-text-secondary uppercase tracking-wider mb-2">
            Scenes
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {SCENE_HUES.map((hue, i) => (
              <div
                key={i}
                className="aspect-video rounded-md flex items-center justify-center text-[10px] font-mono text-white/60"
                style={{ background: `linear-gradient(135deg, hsl(${hue} 55% 22%), hsl(${hue} 40% 10%))` }}
              >
                S{i + 1}
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[12.5px] font-medium text-text-secondary uppercase tracking-wider mb-2">
            Status
          </p>
          <p className="text-[13.5px] text-text-secondary">
            Currently at the <span className="text-text-primary font-medium">{project.stage}</span> stage
            · last touched {project.updatedAt}.
          </p>
        </div>
      </div>
    </div>
  );
}
