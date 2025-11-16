import { OptionsChainTable } from "@/components/OptionsChainTable";

export default function OptionsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">Options Intelligence Hub</h1>
      <p className="text-sm text-slate-400">
        View options chain, OI, IV and AI-powered insights (dummy for now).
      </p>
      <OptionsChainTable />
    </div>
  );
}
