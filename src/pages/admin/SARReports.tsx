import { PageHeader } from "../../components/ui/page-header";
import { DataTable } from "../../components/ui/data-table";
import { FileWarning, Send, Clock, FileCheck } from "lucide-react";

export default function SARReports() {
  const kpis = [
    { label: "Pending Submission", value: "8", icon: <Clock className="text-orange-500 w-5 h-5" /> },
    { label: "Submitted (YTD)", value: "142", icon: <Send className="text-blue-500 w-5 h-5" /> },
    { label: "Accepted by FinCEN", value: "139", icon: <FileCheck className="text-green-500 w-5 h-5" /> },
    { label: "High Priority", value: "3", icon: <FileWarning className="text-red-500 w-5 h-5" /> },
  ];

  const columns = [
    { key: "id", header: "SAR ID" },
    { key: "subject", header: "Subject" },
    { key: "amount", header: "Volume (USD)" },
    { key: "date", header: "Date Generated" },
    { key: "status", header: "Status" },
  ];
  
  const dummyData = [
    { id: "SAR-2026-084", subject: "Syndicate Beta", amount: "$145,000", date: "April 26, 2026", status: "Drafting" },
    { id: "SAR-2026-083", subject: "0x88F...11BA", amount: "$89,200", date: "April 24, 2026", status: "Ready for Review" },
    { id: "SAR-2026-082", subject: "Unknown Network", amount: "$302,500", date: "April 21, 2026", status: "Submitted" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <PageHeader title="SAR / STR Reports" description="Suspicious Activity Reports and Suspicious Transaction Reports." />
      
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
        <DataTable columns={columns} data={dummyData} keyExtractor={(r) => r.id} />
      </div>
    </div>
  );
}
