import { useParams } from "react-router-dom";
import { PageHeader } from "../../components/ui/page-header";
import { Card, CardContent } from "../../components/ui/card";

export default function GameRoom() {
  const { game } = useParams();
  
  return (
    <div>
      <PageHeader title={`${game?.toUpperCase()} Room`} description="Good luck!" />
      <Card className="h-[600px] flex items-center justify-center">
        <CardContent>
          <div className="text-2xl text-[var(--text-muted)]">Game Canvas Placeholder</div>
        </CardContent>
      </Card>
    </div>
  );
}
