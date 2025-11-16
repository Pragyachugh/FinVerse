import { TradesTable } from "@/components/TradesTable";

export default function ReportsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">Reports & Trade Journal</h1>
      <p className="text-sm text-slate-400">
        Track your performance and review your trading history.
      </p>

      <TradesTable />
    </div>
  );
}
