import { PageHeader } from "../../components/ui/page-header";
import { StatCard } from "../../components/ui/stat-card";
import { Card, CardHeader, CardContent } from "../../components/ui/card";
import { Wallet, Activity, ArrowUpRight } from "lucide-react";

export default function Dashboard() {
  return (
    <div>
      <PageHeader title="Dashboard" description="Welcome back! Here's your overview." />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Total Balance" value="$24,500.00" trend={5.2} icon={<Wallet className="w-5 h-5" />} />
        <StatCard title="Recent Activity" value="12" trend={-2.1} icon={<Activity className="w-5 h-5" />} />
        <StatCard title="Total Winnings" value="$1,200.00" trend={12.5} icon={<ArrowUpRight className="w-5 h-5" />} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Recent Transactions" />
          <CardContent>
            <div className="text-sm text-[var(--text-muted)] text-center py-8">No recent transactions</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="Quick Actions" />
          <CardContent>
            <div className="flex gap-4">
               <div className="text-sm text-[var(--text-muted)] text-center py-8 w-full">Actions will appear here</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
