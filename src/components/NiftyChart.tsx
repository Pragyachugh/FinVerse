"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { time: "09:15", price: 22100 },
  { time: "10:00", price: 22080 },
  { time: "11:00", price: 22150 },
  { time: "12:00", price: 22120 },
  { time: "13:00", price: 22180 },
  { time: "14:00", price: 22210 },
  { time: "15:30", price: 22190 },
];

export function NiftyChart() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 h-72">
      <h2 className="text-sm text-slate-300 mb-2">NIFTY 50 Intraday</h2>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="price" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
