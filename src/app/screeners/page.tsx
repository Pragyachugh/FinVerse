import { ScreenerTable } from "@/components/ScreenerTable";

export default function ScreenersPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">Screeners</h1>
      <p className="text-sm text-slate-400">
        Filter stocks based on price, RSI and volume.
      </p>
      <ScreenerTable />
    </div>
  );
}
