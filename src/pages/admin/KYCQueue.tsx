import { PageHeader } from "../../components/ui/page-header";
import { DataTable } from "../../components/ui/data-table";
import { Fingerprint, UserCheck, UserX, Clock } from "lucide-react";

export default function KYCQueue() {
  const kpis = [
    { label: "Awaiting Manual Review", value: "42", icon: <Clock className="text-orange-500 w-5 h-5" /> },
    { label: "Approved Today", value: "841", icon: <UserCheck className="text-green-500 w-5 h-5" /> },
    { label: "Rejected Today", value: "23", icon: <UserX className="text-red-500 w-5 h-5" /> },
    { label: "Auto-Verification Rate", value: "92%", icon: <Fingerprint className="text-blue-500 w-5 h-5" /> },
  ];

  const columns = [
    { key: "reqId", header: "Request ID" },
    { key: "user", header: "User / Email" },
    { key: "tier", header: "Requested Tier" },
    { key: "docs", header: "Documents" },
    { key: "status", header: "Action" },
  ];
  
  const dummyData = [
    { reqId: "KYC-8812", user: "alex_pro@email.com", tier: "Tier 3", docs: "Passport, Bank Statement", status: "Review Required" },
    { reqId: "KYC-8813", user: "0x11A...4B2C", tier: "Tier 2", docs: "Driver's License", status: "Liveness Failed" },
    { reqId: "KYC-8814", user: "sarah_m", tier: "Tier 2", docs: "National ID", status: "Processing" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <PageHeader title="KYC Verification Queue" description="Manual overrides and queue for Know Your Customer verifications." />
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <div key={i} className="p-6 rounded-2xl bg-[var(--bg-panel)] border border-[var(--line)] flex flex-col gap-2 relative overflow-hidden">
            <div className="flex items-center justify-between relative z-10">
              <span className="text-sm font-medium text-[var(--text-muted)]">{kpi.label}</span>
              <div className="p-2 rounded-lg bg-[var(--bg-soft)]">{kpi.icon}</div>
            </div>
            <span className="text-3xl font-bold text-[var(--text)] relative z-10 mt-2">{kpi.value}</span>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-panel)] overflow-hidden">
        <DataTable columns={columns} data={dummyData} keyExtractor={(r) => r.reqId} />
      </div>
    </div>
  );
}
