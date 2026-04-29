import { PageHeader } from "../../components/ui/page-header";
import { Card, CardHeader, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { ArrowDownLeft, ArrowUpRight, ArrowRightLeft } from "lucide-react";

export default function Wallet() {
  return (
    <div>
      <PageHeader title="Wallet" description="Manage your assets and view transaction history." />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <CardHeader title="Balances" />
          <CardContent>
            <div className="text-4xl font-bold text-[var(--text)] mb-6">$24,500.00</div>
            <div className="flex gap-4">
              <Button leftIcon={<ArrowDownLeft className="w-4 h-4" />}>Deposit</Button>
              <Button variant="secondary" leftIcon={<ArrowUpRight className="w-4 h-4" />}>Withdraw</Button>
              <Button variant="secondary" leftIcon={<ArrowRightLeft className="w-4 h-4" />}>Transfer</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
