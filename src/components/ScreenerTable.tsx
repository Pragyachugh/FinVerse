"use client";

import { useEffect, useState } from "react";

type Row = {
  symbol: string;
  price: number;
  rsi: number;
  volume: number;
  sector: string;
};

export function ScreenerTable() {
  const [data, setData] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRSI, setMinRSI] = useState("");
  const [maxRSI, setMaxRSI] = useState("");
  const [sortBy, setSortBy] = useState<"price" | "rsi" | "volume">("price");

  useEffect(() => {
    fetch("/api/mock-screeners")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
        Loading screener…
      </div>
    );
  }

  let filtered = data.filter((row) => {
    if (minPrice && row.price < Number(minPrice)) return false;
    if (maxPrice && row.price > Number(maxPrice)) return false;
    if (minRSI && row.rsi < Number(minRSI)) return false;
    if (maxRSI && row.rsi > Number(maxRSI)) return false;
    return true;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sortBy === "price") return a.price - b.price;
    if (sortBy === "rsi") return a.rsi - b.rsi;
    return a.volume - b.volume;
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4 text-sm">
        <div>
          <div className="text-slate-400 text-xs">Price (Min/Max)</div>
          <div className="flex gap-2">
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded px-2 py-1 w-24"
              placeholder="Min"
            />
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded px-2 py-1 w-24"
              placeholder="Max"
            />
          </div>
        </div>

        <div>
          <div className="text-slate-400 text-xs">RSI (Min/Max)</div>
          <div className="flex gap-2">
            <input
              type="number"
              value={minRSI}
              onChange={(e) => setMinRSI(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded px-2 py-1 w-24"
              placeholder="Min"
            />
            <input
              type="number"
              value={maxRSI}
              onChange={(e) => setMaxRSI(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded px-2 py-1 w-24"
              placeholder="Max"
            />
          </div>
        </div>

        <div>
          <div className="text-slate-400 text-xs">Sort by</div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-slate-950 border border-slate-700 rounded px-2 py-1"
          >
            <option value="price">Price</option>
            <option value="rsi">RSI</option>
            <option value="volume">Volume</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <table className="w-full text-sm">
        <thead className="text-slate-400">
          <tr>
            <th className="text-left py-2">Symbol</th>
            <th className="text-right">Price</th>
            <th className="text-right">RSI</th>
            <th className="text-right">Volume</th>
            <th className="text-left">Sector</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((row, idx) => (
            <tr key={idx} className="border-t border-slate-800">
              <td className="py-2">{row.symbol}</td>
              <td className="text-right">{row.price}</td>
              <td className="text-right">{row.rsi}</td>
              <td className="text-right">{row.volume.toLocaleString()}</td>
              <td>{row.sector}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {filtered.length === 0 && (
        <div className="text-xs text-slate-500 mt-3">
          No stocks match the current filters.
        </div>
      )}
    </div>
  );
}
