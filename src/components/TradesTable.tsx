type Trade = {
  symbol: string;
  type: "CE" | "PE" | "EQ";
  direction: "BUY" | "SELL";
  qty: number;
  pnl: number;
  date: string;
};

const trades: Trade[] = [
  { symbol: "BANKNIFTY 22000 CE", type: "CE", direction: "BUY", qty: 25, pnl: 1200, date: "2025-11-10" },
  { symbol: "NIFTY 22000 PE", type: "PE", direction: "SELL", qty: 50, pnl: -800, date: "2025-11-11" },
];

export function TradesTable() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4">
      <h2 className="text-sm text-slate-300 mb-2">Recent Trades</h2>
      <table className="w-full text-sm">
        <thead className="text-slate-400">
          <tr>
            <th className="text-left py-2">Symbol</th>
            <th className="text-left">Type</th>
            <th className="text-left">Dir</th>
            <th className="text-right">Qty</th>
            <th className="text-right">P&L (₹)</th>
            <th className="text-right">Date</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((t, idx) => (
            <tr key={idx} className="border-t border-slate-800">
              <td className="py-2">{t.symbol}</td>
              <td>{t.type}</td>
              <td>{t.direction}</td>
              <td className="text-right">{t.qty}</td>
              <td className={`text-right ${t.pnl >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                {t.pnl}
              </td>
              <td className="text-right">{t.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
