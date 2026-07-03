import { Film, Clock, Radio, TrendingUp } from "lucide-react";
import StatCard from "@/components/StatCard";
import ProjectCard from "@/components/ProjectCard";
import { projects, channels } from "@/lib/mockData";
import Link from "next/link";

export default function DashboardPage() {
  const active = projects.filter((p) => p.status !== "Published");

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <div className="mb-7">
        <h1 className="font-display font-bold text-2xl tracking-tight">Dashboard</h1>
        <p className="text-[13px] text-text-secondary mt-1">
          Everything moving through the pipeline right now.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Videos in production" value="5" delta="+2 this week" icon={Film} tone="up" />
        <StatCard label="Avg. time to publish" value="38m" delta="-6m" icon={Clock} tone="up" />
        <StatCard label="Connected channels" value="3 / 4" icon={Radio} />
        <StatCard label="Est. RPM (last 30d)" value="$18.40" delta="+$1.10" icon={TrendingUp} tone="up" />
      </div>

      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[13px] font-medium text-text-secondary uppercase tracking-wider">
          In progress
        </h2>
        <Link href="/projects" className="text-[12.5px] text-signal hover:underline">
          View all projects
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {active.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[13px] font-medium text-text-secondary uppercase tracking-wider">
          Channels
        </h2>
        <Link href="/channels" className="text-[12.5px] text-signal hover:underline">
          Manage channels
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {channels.map((c) => (
          <div key={c.id} className="rounded-lg border border-hairline bg-surface p-4">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span
                className="w-8 h-8 rounded-md shrink-0"
                style={{ background: `hsl(${c.hue} 55% 30%)` }}
              />
              <div className="min-w-0">
                <p className="text-[13px] font-medium truncate">{c.name}</p>
                <p className="text-[11.5px] text-text-faint truncate">{c.handle}</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11.5px] text-text-secondary">
              <span>{c.subscribers} subs</span>
              <span className={c.connected ? "text-encode" : "text-text-faint"}>
                {c.connected ? "Connected" : "Not connected"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
