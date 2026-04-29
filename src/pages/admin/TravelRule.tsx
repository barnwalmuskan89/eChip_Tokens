import { PageHeader } from "../../components/ui/page-header";
import { DataTable } from "../../components/ui/data-table";
import { Link as LinkIcon, Database, CheckSquare } from "lucide-react";

export default function TravelRule() {
  const kpis = [
    { label: "VASP Handshakes", value: "8,204", icon: <LinkIcon className="text-blue-500 w-5 h-5" /> },
    { label: "Missing Originator Info", value: "14", icon: <Database className="text-orange-500 w-5 h-5" /> },
    { label: "Outbound Compliant", value: "99.8%", icon: <CheckSquare className="text-green-500 w-5 h-5" /> },
  ];

  const columns = [
    { key: "txId", header: "Transaction Hash" },
    { key: "vasp", header: "Counterparty VASP" },
    { key: "amount", header: "Amount" },
    { key: "status", header: "Status" },
  ];
  
  const dummyData = [
    { txId: "0x8fa9...b22c", vasp: "Binance International", amount: "$12,400.00", status: "Verified" },
    { txId: "0x3bb1...e45a", vasp: "Kraken", amount: "$5,000.00", status: "Verified" },
    { txId: "0x9cc2...f88b", vasp: "Unknown / Unhosted", amount: "$22,100.00", status: "Pending Fallback KYC" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <PageHeader title="Travel Rule Records" description="FATF Travel Rule protocol data sharing and VASP verifications." />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
        <DataTable columns={columns} data={dummyData} keyExtractor={(r) => r.txId} />
      </div>
    </div>
  );
}
