import { StatCard } from "@/components/StatCard";
import { NiftyChart } from "@/components/NiftyChart";
import { AiAssistantPanel } from "@/components/AiAssistantPanel";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="NIFTY 50" value="22,150" subtext="+0.85% today" />
        <StatCard label="BANKNIFTY" value="47,200" subtext="-0.25% today" />
        <StatCard label="Portfolio P&L" value="+₹12,340" subtext="This month" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <NiftyChart />
        </div>
        <AiAssistantPanel />
      </div>
    </div>
  );
}
