import { Trophy, Users, Dices, ShieldCheck, Gamepad2, Medal } from "lucide-react";
import { Link } from "react-router-dom";

export default function GamingPlatformEcosystem() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* Hero Visual */}
        <div className="w-full aspect-[21/9] rounded-[40px] bg-[url('https://images.unsplash.com/photo-1596838132731-3301c3fd4317?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center relative overflow-hidden mb-32 flex items-center justify-center shadow-2xl">
           <div className="absolute inset-0 bg-[#0E1625]/80 backdrop-blur-sm" />
           <div className="relative z-10 text-center max-w-[800px] px-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
                <Gamepad2 className="w-4 h-4" /> Core Platform
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
                Where Web3 Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A581DF] to-yellow-400">Vegas</span>
              </h1>
              <p className="text-xl text-white/80 mb-10">
                A globally accessible, fully transparent casino engine powered entirely by smart contracts. No deposits. No withdrawals. Pure decentralized gaming.
              </p>
              <Link to="/gaming/lobby" className="inline-flex px-8 py-4 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors items-center gap-2">
                Enter the Casino <Trophy className="w-5 h-5" />
              </Link>
           </div>
        </div>

        {/* Player Liquidity Pools */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Become the House</h2>
            <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
              Traditional casinos keep all the profits. eChip democratizes the bankroll. By providing USDC liquidity to the House Pool, you earn a real-time APY generated from the casino's mathematical edge.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-6 rounded-2xl bg-[#131D2F]/50 border border-[#10B981]/20">
                <div className="text-3xl font-bold text-[#10B981] mb-1">18.4%</div>
                <div className="text-sm text-[#88A0BF]">Current Pool APY</div>
              </div>
              <div className="p-6 rounded-2xl bg-[#131D2F]/50 border border-[#4DA3FF]/20">
                <div className="text-3xl font-bold text-[#4DA3FF] mb-1">$4.2M</div>
                <div className="text-sm text-[#88A0BF]">Total Value Locked</div>
              </div>
            </div>
            <button className="px-8 py-4 rounded-xl bg-[#131D2F] border border-[rgba(255,255,255,0.1)] text-white font-bold hover:bg-[#1a263c] transition-colors">
              Provide Liquidity
            </button>
          </div>
          <div className="flex-1 w-full max-w-[500px] relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[120%] bg-yellow-500/10 blur-[100px] rounded-full pointer-events-none" />
            <img src="https://images.unsplash.com/photo-1621504450181-5d156f028bc3?q=80&w=800&auto=format&fit=crop" className="w-full rounded-[40px] border border-[rgba(255,255,255,0.1)] relative z-10 opacity-80" alt="Vault" />
          </div>
        </div>

        {/* Platform Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {[
            { icon: <Dices className="w-8 h-8 text-[#A581DF]" />, title: "Provably Fair Oracle", desc: "Every dice roll, card deal, and roulette spin is backed by Chainlink VRF ensuring cryptographically proven randomness." },
            { icon: <Users className="w-8 h-8 text-[#4DA3FF]" />, title: "Social Multiplayer", desc: "Bet alongside friends, chat in real-time lobbies, and follow the trades of top-performing whales." },
            { icon: <ShieldCheck className="w-8 h-8 text-[#10B981]" />, title: "Direct Settlement", desc: "Winnings are transferred to your wallet block-by-block. Zero hold times, zero withdrawal limits." },
          ].map((feat, i) => (
             <div key={i} className="p-10 rounded-[32px] bg-[#131D2F]/30 border border-[rgba(255,255,255,0.05)] text-center hover:bg-[#131D2F]/60 transition-colors">
               <div className="w-20 h-20 mx-auto rounded-full bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] flex items-center justify-center mb-6">
                 {feat.icon}
               </div>
               <h3 className="text-2xl font-bold text-white mb-4">{feat.title}</h3>
               <p className="text-[#88A0BF] leading-relaxed">{feat.desc}</p>
             </div>
          ))}
        </div>

        {/* VIP Rewards Banner */}
        <div className="w-full rounded-[40px] bg-gradient-to-r from-[#1A1A1A] to-[#000000] border border-yellow-500/30 p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-yellow-500/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="relative z-10 max-w-[600px]">
            <div className="flex items-center gap-3 mb-6">
              <Medal className="w-8 h-8 text-yellow-500" />
              <h2 className="text-4xl font-bold text-white">eChip VIP Club</h2>
            </div>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Level up as you wager. Progress from Bronze to Black Tier to unlock daily rakebacks, weekly loss-back bonuses, a dedicated VIP host, and exclusive access to high-roller OTC tables.
            </p>
            <button className="px-8 py-4 rounded-xl bg-yellow-500 text-black font-extrabold hover:bg-yellow-400 transition-colors">
              View Reward Tiers
            </button>
          </div>
          <div className="hidden lg:flex gap-4 relative z-10 mt-10 md:mt-0">
             <div className="w-24 h-32 rounded-2xl bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center font-bold text-black border border-white/20 shadow-xl -rotate-12 transform origin-bottom">Silver</div>
             <div className="w-24 h-32 rounded-2xl bg-gradient-to-br from-yellow-300 to-yellow-600 flex items-center justify-center font-bold text-black border border-white/20 shadow-xl z-10 scale-110">Gold</div>
             <div className="w-24 h-32 rounded-2xl bg-gradient-to-br from-gray-800 to-black flex items-center justify-center font-bold text-yellow-500 border border-yellow-500/50 shadow-xl rotate-12 transform origin-bottom">Black</div>
          </div>
        </div>

        {/* Live Multiplayer Leaderboard */}
        <div className="w-full mb-32 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 w-full bg-[#0A101C] rounded-[40px] border border-[rgba(255,255,255,0.05)] shadow-2xl p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#A581DF]/10 to-transparent pointer-events-none" />
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-white">Global Leaderboard</h3>
              <div className="px-3 py-1 rounded bg-[#A581DF]/20 text-[#A581DF] text-xs font-bold uppercase tracking-wider">Weekly PNL</div>
            </div>
            
            <div className="space-y-4 relative z-10">
              {[
                { rank: 1, user: "0xKrypto", avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=100&auto=format&fit=crop", win: "+$142,500", winRate: "68%" },
                { rank: 2, user: "DegenKing", avatar: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=100&auto=format&fit=crop", win: "+$89,200", winRate: "54%" },
                { rank: 3, user: "Whale_Alert", avatar: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?q=80&w=100&auto=format&fit=crop", win: "+$45,100", winRate: "72%" },
                { rank: 4, user: "SatoshiFan", avatar: "https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?q=80&w=100&auto=format&fit=crop", win: "+$21,450", winRate: "51%" },
              ].map((row, i) => (
                <div key={i} className={`flex items-center justify-between p-4 rounded-2xl border ${row.rank === 1 ? 'bg-[#A581DF]/10 border-[#A581DF]/30' : 'bg-[#131D2F] border-[rgba(255,255,255,0.02)]'}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${row.rank === 1 ? 'bg-yellow-500 text-black' : row.rank === 2 ? 'bg-gray-300 text-black' : row.rank === 3 ? 'bg-yellow-700 text-white' : 'bg-[rgba(255,255,255,0.05)] text-white'}`}>
                      {row.rank}
                    </div>
                    <img src={row.avatar} className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.1)]" alt={row.user} />
                    <span className="text-white font-bold">{row.user}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-[#10B981] font-bold">{row.win}</div>
                    <div className="text-xs text-[#88A0BF]">WR: {row.winRate}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex-1 w-full">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Compete & Conquer</h2>
            <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
              Every bet you place contributes to your standing on the Global Leaderboard. Finish in the top 100 at the end of the week to earn a share of the community prize pool, paid directly to your wallet in USDC.
            </p>
            <button className="px-8 py-4 rounded-xl bg-[#A581DF] text-white font-bold hover:bg-[#8e6fc2] transition-colors">
              View Leaderboards
            </button>
          </div>
        </div>

        {/* Streamer Mode Feature */}
        <div className="w-full mb-16 rounded-[40px] bg-gradient-to-br from-[#131D2F] to-[#0A101C] border border-[#4DA3FF]/20 p-12 relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#4DA3FF]/20 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="flex-1 w-full relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase mb-6">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> Live on Twitch
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">Built for Streamers</h2>
            <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
              Easily broadcast your gameplay. Toggle "Streamer Mode" to instantly hide your overall portfolio balance and generate a clean OBS overlay URL to show your live session PNL directly on stream.
            </p>
            <div className="flex gap-4">
              <div className="px-4 py-2 rounded border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)] text-white text-sm">OBS Integration</div>
              <div className="px-4 py-2 rounded border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)] text-white text-sm">Balance Hiding</div>
            </div>
          </div>
          
          <div className="flex-1 w-full relative z-10">
             <div className="aspect-video w-full rounded-2xl border-4 border-black bg-[#1A1A24] overflow-hidden shadow-2xl relative flex flex-col">
               <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity" alt="Streamer" />
               <div className="absolute top-4 left-4 p-3 rounded-lg bg-black/80 backdrop-blur-md border border-[rgba(255,255,255,0.1)]">
                 <div className="text-[10px] text-[#88A0BF] uppercase tracking-wider mb-1">Session PNL</div>
                 <div className="text-xl font-bold text-[#10B981]">+ $4,200.00</div>
               </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
