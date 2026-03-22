"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { monthlyRevenue } from "@/lib/mock-data";

export function DashboardChart() {
  return (
    <div className="h-[320px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={monthlyRevenue} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FFD60A" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#FFD60A" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#E7DEF8" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: "#6D6482", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#6D6482", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 18, border: "1px solid rgba(30,10,60,0.08)", backgroundColor: "#120724", color: "#fff" }} />
          <Area type="monotone" dataKey="revenue" stroke="#1E0A3C" strokeWidth={3} fill="url(#colorRevenue)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

