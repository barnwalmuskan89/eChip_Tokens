import { PageHeader } from "../../components/ui/page-header";
import { DataTable } from "../../components/ui/data-table";

export default function Users() {
  const columns = [
    { key: "id", header: "User ID" },
    { key: "email", header: "Email" },
    { key: "role", header: "Role" },
  ];
  
  return (
    <div>
      <PageHeader title="Users" description="Manage platform users." />
      <DataTable columns={columns} data={[] as any[]} keyExtractor={(r) => r.id} />
    </div>
  );
}
