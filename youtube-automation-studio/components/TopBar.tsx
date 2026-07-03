"use client";

import Link from "next/link";
import { Search, Plus, Bell } from "lucide-react";

export default function TopBar() {
  return (
    <header className="h-16 border-b border-hairline bg-ink/80 backdrop-blur px-4 md:px-6 flex items-center gap-4 sticky top-0 z-10">
      <div className="flex-1 max-w-md relative">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-faint"
        />
        <input
          type="text"
          placeholder="Search projects, channels, scripts…"
          className="w-full bg-surface border border-hairline rounded-md pl-9 pr-3 py-2 text-[13px] placeholder:text-text-faint focus:border-signal/60 outline-none transition-colors"
        />
      </div>
      <div className="flex-1" />
      <button
        aria-label="Notifications"
        className="w-9 h-9 rounded-md border border-hairline bg-surface flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-text-faint transition-colors"
      >
        <Bell size={15} />
      </button>
      <Link
        href="/projects/new"
        className="inline-flex items-center gap-1.5 rounded-md bg-signal text-white text-[13px] font-medium px-3.5 py-2 hover:bg-signal/90 transition-colors"
      >
        <Plus size={15} />
        New project
      </Link>
    </header>
  );
}
