"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";
import StatCard from "@/components/StatCard";
import { Eye, TrendingUp, Clock3, DollarSign } from "lucide-react";

const views = [
  { day: "Mon", views: 4200 },
  { day: "Tue", views: 5100 },
  { day: "Wed", views: 4800 },
  { day: "Thu", views: 6300 },
  { day: "Fri", views: 7100 },
  { day: "Sat", views: 8900 },
  { day: "Sun", views: 8100 },
];

const rpmByNiche = [
  { niche: "Finance", rpm: 24.1 },
  { niche: "History", rpm: 11.4 },
  { niche: "Cooking", rpm: 8.2 },
  { niche: "Space", rpm: 9.6 },
  { niche: "Philosophy", rpm: 6.8 },
];

export default function AnalyticsPage() {
  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <div className="mb-7">
        <h1 className="font-display font-bold text-2xl tracking-tight">Analytics</h1>
        <p className="text-[13px] text-text-secondary mt-1">
          Performance across every connected channel, last 7 days.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total views" value="44.5K" delta="+12.4%" icon={Eye} tone="up" />
        <StatCard label="Avg. view duration" value="6:42" delta="+0:18" icon={Clock3} tone="up" />
        <StatCard label="Watch-through rate" value="61%" delta="-2%" icon={TrendingUp} tone="down" />
        <StatCard label="Est. revenue" value="$812" delta="+$96" icon={DollarSign} tone="up" />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <div className="rounded-lg border border-hairline bg-surface p-5">
          <p className="text-[13px] font-medium mb-4">Views this week</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={views}>
              <CartesianGrid stroke="#2A2F3B" vertical={false} />
              <XAxis dataKey="day" stroke="#565D6E" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#565D6E" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: "#1E222C",
                  border: "1px solid #2A2F3B",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="views" stroke="#FF4B2E" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg border border-hairline bg-surface p-5">
          <p className="text-[13px] font-medium mb-4">Est. RPM by niche</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={rpmByNiche}>
              <CartesianGrid stroke="#2A2F3B" vertical={false} />
              <XAxis dataKey="niche" stroke="#565D6E" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#565D6E" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: "#1E222C",
                  border: "1px solid #2A2F3B",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="rpm" fill="#3DDC84" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-[11.5px] text-text-faint font-mono">
        Sample data — connect the YouTube Analytics API in Settings to pull real numbers per channel.
      </p>
    </div>
  );
}
