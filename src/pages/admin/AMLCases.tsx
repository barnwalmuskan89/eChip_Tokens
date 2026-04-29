import { PageHeader } from "../../components/ui/page-header";
import { DataTable } from "../../components/ui/data-table";
import { AlertTriangle, ShieldAlert, Activity, CheckCircle } from "lucide-react";

export default function AMLCases() {
  const kpis = [
    { label: "Active Investigations", value: "24", icon: <ShieldAlert className="text-red-500 w-5 h-5" /> },
    { label: "High Risk Flags", value: "12", icon: <AlertTriangle className="text-orange-500 w-5 h-5" /> },
    { label: "Cleared Today", value: "156", icon: <CheckCircle className="text-green-500 w-5 h-5" /> },
    { label: "AI Confidence Avg", value: "94%", icon: <Activity className="text-blue-500 w-5 h-5" /> },
  ];

  const columns = [
    { key: "id", header: "Case ID" },
    { key: "user", header: "User / Wallet" },
    { key: "riskScore", header: "Risk Score" },
    { key: "reason", header: "Flag Reason" },
    { key: "status", header: "Status" },
  ];
  
  const dummyData = [
    { id: "CASE-9021", user: "0x7F2...9A1B", riskScore: "98", reason: "Tornado Cash Interaction", status: "Critical" },
    { id: "CASE-9020", user: "john_doe", riskScore: "85", reason: "Velocity Limit Exceeded", status: "Investigating" },
    { id: "CASE-9019", user: "0x1A4...2C99", riskScore: "76", reason: "Multiple IP Changes", status: "Pending Review" },
    { id: "CASE-9018", user: "alice_crypto", riskScore: "91", reason: "Sanctioned Entity Match", status: "Frozen" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="AML Cases" description="Real-time Anti-Money Laundering alerts and investigations queue." />
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <div key={i} className="p-6 rounded-2xl bg-[var(--bg-panel)] border border-[var(--line)] flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[var(--text-muted)]">{kpi.label}</span>
              {kpi.icon}
            </div>
            <span className="text-3xl font-bold text-[var(--text)]">{kpi.value}</span>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-panel)] overflow-hidden">
        <DataTable columns={columns} data={dummyData} keyExtractor={(r) => r.id} />
      </div>
    </div>
  );
}
