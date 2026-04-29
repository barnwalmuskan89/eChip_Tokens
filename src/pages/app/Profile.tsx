import { PageHeader } from "../../components/ui/page-header";
import { Card, CardHeader, CardContent } from "../../components/ui/card";

export default function Profile() {
  return (
    <div>
      <PageHeader title="Profile" description="Manage your personal information and security." />
      <Card>
        <CardHeader title="Personal Information" />
        <CardContent>
          <div className="text-sm text-[var(--text-muted)] py-8 text-center">Profile details placeholder.</div>
        </CardContent>
      </Card>
    </div>
  );
}
