"use client";

import { useEffect, useState } from "react";

type OptionRow = {
  strike: number;
  type: "CE" | "PE";
  ltp: number;
  oi: number;
  iv: number;
};

export function OptionsChainTable() {
  const [data, setData] = useState<OptionRow[]>([]);
  const [loading, setLoading] = useState(true);

  // new states
  const [symbol, setSymbol] = useState("BANKNIFTY");
  const [typeFilter, setTypeFilter] = useState<"ALL" | "CE" | "PE">("ALL");
  const [minStrike, setMinStrike] = useState("");
  const [maxStrike, setMaxStrike] = useState("");

  useEffect(() => {
    setLoading(true);
    // for now symbol doesn’t change the API, we just simulate
    fetch("/api/mock-options")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []); // later we can refetch when symbol changes

  if (loading) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
        Loading options chain…
      </div>
    );
  }

  // apply filters on the frontend
  const filteredData = data.filter((row) => {
    if (typeFilter !== "ALL" && row.type !== typeFilter) return false;

    if (minStrike && row.strike < Number(minStrike)) return false;
    if (maxStrike && row.strike > Number(maxStrike)) return false;

    return true;
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      {/* Top controls */}
      <div className="flex flex-wrap gap-3 items-center justify-between mb-4">
        <div className="flex gap-2 items-center">
          <span className="text-sm text-slate-400">Symbol:</span>
          <input
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            className="bg-slate-950 border border-slate-700 text-sm rounded px-2 py-1"
            placeholder="BANKNIFTY"
          />
        </div>

        <div className="flex gap-2 items-center">
          <span className="text-sm text-slate-400">Type:</span>
          <select
            className="bg-slate-950 border border-slate-700 text-sm rounded px-2 py-1"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as any)}
          >
            <option value="ALL">All</option>
            <option value="CE">Calls</option>
            <option value="PE">Puts</option>
          </select>
        </div>

        <div className="flex gap-2 items-center">
          <span className="text-sm text-slate-400">Strike:</span>
          <input
            type="number"
            value={minStrike}
            onChange={(e) => setMinStrike(e.target.value)}
            className="bg-slate-950 border border-slate-700 text-sm rounded px-2 py-1 w-24"
            placeholder="Min"
          />
          <input
            type="number"
            value={maxStrike}
            onChange={(e) => setMaxStrike(e.target.value)}
            className="bg-slate-950 border border-slate-700 text-sm rounded px-2 py-1 w-24"
            placeholder="Max"
          />
        </div>
      </div>

      {/* Table */}
      <table className="w-full text-sm">
        <thead className="text-slate-400">
          <tr>
            <th className="text-left py-2">Strike</th>
            <th className="text-left">Type</th>
            <th className="text-right">LTP</th>
            <th className="text-right">OI</th>
            <th className="text-right">IV</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((row, idx) => (
            <tr key={idx} className="border-t border-slate-800">
              <td className="py-2">{row.strike}</td>
              <td>{row.type}</td>
              <td className="text-right">{row.ltp}</td>
              <td className="text-right">{row.oi.toLocaleString()}</td>
              <td className="text-right">{row.iv}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredData.length === 0 && (
        <div className="text-xs text-slate-500 mt-3">
          No contracts match the current filters.
        </div>
      )}
    </div>
  );
}
