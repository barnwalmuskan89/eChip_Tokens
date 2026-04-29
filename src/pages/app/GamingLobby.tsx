import { PageHeader } from "../../components/ui/page-header";
import { Card } from "../../components/ui/card";
import { Link } from "react-router-dom";

export default function GamingLobby() {
  const games = [
    { id: "crash", name: "Crash", color: "bg-red-500/20 text-red-500" },
    { id: "slots", name: "Slots", color: "bg-yellow-500/20 text-yellow-500" },
    { id: "blackjack", name: "Blackjack", color: "bg-green-500/20 text-green-500" },
    { id: "poker", name: "Poker", color: "bg-blue-500/20 text-blue-500" },
  ];

  return (
    <div>
      <PageHeader title="Gaming Lobby" description="Choose a game to start playing." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {games.map((g) => (
          <Link key={g.id} to={`/app/gaming/${g.id}`}>
            <Card className="hover:scale-[1.02] transition-transform cursor-pointer h-40 flex items-center justify-center">
              <div className="text-xl font-bold">{g.name}</div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
