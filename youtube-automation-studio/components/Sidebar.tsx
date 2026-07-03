"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Film,
  PlusCircle,
  Radio,
  BarChart3,
  Settings,
  Clapperboard,
} from "lucide-react";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: Film },
  { href: "/projects/new", label: "New project", icon: PlusCircle },
  { href: "/channels", label: "Channels", icon: Radio },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col border-r border-hairline bg-surface">
      <div className="h-16 flex items-center gap-2 px-5 border-b border-hairline">
        <div className="w-8 h-8 rounded-md bg-signal/15 flex items-center justify-center">
          <Clapperboard size={18} className="text-signal" />
        </div>
        <span className="font-display font-bold text-[15px] tracking-tight">
          Reel Forge
        </span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV.map((item) => {
          const active =
            item.href === "/projects"
              ? pathname === "/projects"
              : pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-3 rounded-md px-3 py-2 text-[13.5px] transition-colors ${
                active
                  ? "bg-raised text-text-primary"
                  : "text-text-secondary hover:text-text-primary hover:bg-raised/60"
              }`}
            >
              <Icon
                size={16}
                className={active ? "text-signal" : "text-text-faint group-hover:text-text-secondary"}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-hairline">
        <div className="rounded-md bg-raised border border-hairline p-3">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-encode animate-pulse-rec" />
            <span className="text-[11px] font-mono text-text-secondary uppercase tracking-wider">
              Render queue
            </span>
          </div>
          <p className="text-[12px] text-text-secondary leading-snug">
            2 videos assembling · avg 4m 12s
          </p>
        </div>
      </div>
    </aside>
  );
}
