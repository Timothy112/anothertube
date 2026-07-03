import Link from "next/link";
import { ProjectSummary } from "@/lib/types";
import { Clock } from "lucide-react";

const STATUS_STYLE: Record<ProjectSummary["status"], string> = {
  Drafting: "bg-hairline text-text-secondary",
  Voicing: "bg-cue/15 text-cue",
  Rendering: "bg-signal/15 text-signal",
  "Ready to publish": "bg-encode/15 text-encode",
  Published: "bg-encode/25 text-encode",
};

export default function ProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group rounded-lg border border-hairline bg-surface overflow-hidden hover:border-text-faint transition-colors"
    >
      <div
        className="h-28 relative flex items-end p-3"
        style={{
          background: `linear-gradient(135deg, hsl(${project.thumbnailHue} 55% 22%), hsl(${project.thumbnailHue} 45% 12%))`,
        }}
      >
        <div className="absolute top-2 right-2 flex items-center gap-1 bg-ink/60 backdrop-blur rounded px-1.5 py-0.5 text-[11px] font-mono text-text-secondary">
          <Clock size={11} />
          {project.durationEstimate}
        </div>
        <span
          className={`text-[11px] font-medium rounded px-1.5 py-0.5 ${STATUS_STYLE[project.status]}`}
        >
          {project.status}
        </span>
      </div>
      <div className="p-3.5">
        <p className="text-[13.5px] font-medium leading-snug line-clamp-2 group-hover:text-signal transition-colors">
          {project.title}
        </p>
        <div className="mt-2.5 flex items-center justify-between text-[12px] text-text-secondary">
          <span>{project.channel}</span>
          <span>{project.updatedAt}</span>
        </div>
      </div>
    </Link>
  );
}
