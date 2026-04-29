import { Outlet } from "react-router-dom";
import { AppShell } from "../components/ui/app-shell";

export default function AdminLayout() {
  return (
    <AppShell isAdmin={true}>
      <Outlet />
    </AppShell>
  );
}
