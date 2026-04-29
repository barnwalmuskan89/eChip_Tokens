import { PageHeader } from "../../components/ui/page-header";
import { Card, CardHeader, CardContent } from "../../components/ui/card";

export default function Payments() {
  return (
    <div>
      <PageHeader title="Payments" description="Manage your on-ramp and off-ramp transactions." />
      <Card>
        <CardHeader title="Payment Methods" />
        <CardContent>
          <div className="text-sm text-[var(--text-muted)] py-8 text-center">No payment methods configured.</div>
        </CardContent>
      </Card>
    </div>
  );
}
