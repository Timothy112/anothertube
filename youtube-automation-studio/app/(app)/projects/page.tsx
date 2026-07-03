import Link from "next/link";
import { Plus } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/mockData";

const FILTERS = ["All", "Drafting", "Voicing", "Rendering", "Ready to publish", "Published"];

export default function ProjectsPage() {
  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl tracking-tight">Projects</h1>
          <p className="text-[13px] text-text-secondary mt-1">
            {projects.length} videos across every stage of the line.
          </p>
        </div>
        <Link
          href="/projects/new"
          className="inline-flex items-center gap-1.5 rounded-md bg-signal text-white text-[13px] font-medium px-3.5 py-2 hover:bg-signal/90 transition-colors"
        >
          <Plus size={15} />
          New project
        </Link>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {FILTERS.map((f, i) => (
          <button
            key={f}
            className={`text-[12.5px] px-3 py-1.5 rounded-full border transition-colors ${
              i === 0
                ? "bg-raised border-text-faint text-text-primary"
                : "border-hairline text-text-secondary hover:text-text-primary hover:border-text-faint"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}
