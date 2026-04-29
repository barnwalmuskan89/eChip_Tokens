import { Outlet } from "react-router-dom";
import { AppShell } from "../components/ui/app-shell";

export default function AppLayout() {
  return (
    <AppShell isAdmin={false}>
      <Outlet />
    </AppShell>
  );
}
