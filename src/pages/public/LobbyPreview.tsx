import { Link } from "react-router-dom";
import { Play, Sparkles, Trophy, Users } from "lucide-react";

export default function LobbyPreview() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32 overflow-hidden relative">
      
      {/* Background Gradients */}
      <div className="absolute top-0 right-[-10%] w-[800px] h-[800px] bg-gradient-to-br from-[#4DA3FF]/10 to-transparent blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-[#A581DF]/10 to-transparent blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* Hero Section */}
        <div className="text-center max-w-[800px] mb-20 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#131D2F] border border-[rgba(255,255,255,0.05)] text-[#4DA3FF] text-sm font-bold tracking-wide uppercase mb-6 shadow-xl shadow-[#4DA3FF]/10">
            <Sparkles className="w-4 h-4" /> Next-Gen Web3 Gaming
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            The ultimate <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">casino lobby</span>
          </h1>
          <p className="text-xl text-[#88A0BF] mb-10 leading-relaxed font-light">
            Experience provably fair games with instant Web3 settlements. No deposits, no withdrawals—just pure, decentralized gaming directly from your wallet.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/app/gaming" className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#4DA3FF] to-[#A581DF] text-white font-bold text-[15px] hover:shadow-[0_0_40px_rgba(77,163,255,0.4)] transition-all duration-300 flex items-center justify-center gap-2 group">
              <Play className="w-5 h-5 fill-current" />
              Enter Live Lobby
            </Link>
          </div>
        </div>

        {/* Floating Mockup UI */}
        <div className="w-full relative rounded-t-[40px] border border-[rgba(255,255,255,0.1)] border-b-0 bg-[#0A101C]/80 backdrop-blur-2xl p-4 md:p-8 animate-in slide-in-from-bottom-12 duration-1000 delay-200 fade-in shadow-[0_-20px_100px_rgba(0,0,0,0.5)]">
          <div className="w-full rounded-[24px] overflow-hidden border border-[rgba(255,255,255,0.05)] bg-[#131D2F] aspect-[16/9] relative group">
            <img 
              src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=1920&auto=format&fit=crop" 
              alt="Gaming Dashboard Preview"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A101C] via-[#0A101C]/40 to-transparent" />
            
            {/* Overlay UI Elements */}
            <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col md:flex-row justify-between items-end">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">Live Multi-player Roulette</h3>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-2 text-[#10B981] font-semibold bg-[#10B981]/10 px-3 py-1 rounded-lg backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" /> Live Now
                  </span>
                  <span className="flex items-center gap-2 text-white/80 font-medium">
                    <Users className="w-4 h-4" /> 1,248 Players
                  </span>
                </div>
              </div>
              <div className="hidden md:flex flex-col items-end">
                <span className="text-white/60 font-medium mb-1">Total Prize Pool</span>
                <span className="text-3xl font-bold text-[#A581DF]">145.2 ETH</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-24">
          {[
            { title: "Zero Gas Fees", desc: "eChip's Layer-2 architecture means you never pay gas fees when placing a bet.", icon: <Sparkles className="w-6 h-6 text-[#4DA3FF]" /> },
            { title: "Provably Fair", desc: "Every game result is verifiable on-chain using Chainlink VRF for true randomness.", icon: <Trophy className="w-6 h-6 text-[#A581DF]" /> },
            { title: "Instant Settlement", desc: "Winnings are instantly routed back to your connected web3 wallet. No waiting.", icon: <Play className="w-6 h-6 text-[#10B981]" /> },
          ].map((feat, i) => (
            <div key={i} className="p-8 rounded-[32px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] hover:bg-[#131D2F] transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#4DA3FF]/30 transition-all duration-300">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
              <p className="text-[#88A0BF] leading-relaxed text-sm">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* Live Winners Marquee Section */}
        <div className="w-full mt-32 relative">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Recent Big Wins</h2>
            <p className="text-[#88A0BF]">Live payouts broadcasted directly from the blockchain.</p>
          </div>
          
          <div className="flex flex-col gap-4 relative overflow-hidden h-[400px]">
            {/* Fade overlays for smooth scrolling effect */}
            <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#0E1625] to-transparent z-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0E1625] to-transparent z-10 pointer-events-none" />

            {/* Fake scrolling list */}
            <div className="animate-[scroll_20s_linear_infinite] flex flex-col gap-4">
              {[
                { user: "0x4A...9F21", game: "Roulette", amount: "+ 12.4 ETH", time: "2 min ago", color: "text-[#10B981]" },
                { user: "DegenKing", game: "Blackjack", amount: "+ 5,420 USDC", time: "5 min ago", color: "text-[#10B981]" },
                { user: "0x88...1B4A", game: "Neon Slots", amount: "+ 1.2 BTC", time: "12 min ago", color: "text-[#A581DF]" },
                { user: "Whale_0x", game: "Baccarat", amount: "+ 45.0 ETH", time: "18 min ago", color: "text-[#4DA3FF]" },
                { user: "0x4A...9F21", game: "Roulette", amount: "+ 12.4 ETH", time: "2 min ago", color: "text-[#10B981]" },
                { user: "DegenKing", game: "Blackjack", amount: "+ 5,420 USDC", time: "5 min ago", color: "text-[#10B981]" },
              ].map((win, i) => (
                <div key={i} className="flex items-center justify-between p-5 rounded-2xl bg-[#131D2F]/40 border border-[rgba(255,255,255,0.03)] hover:bg-[#131D2F] transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-yellow-500" />
                    </div>
                    <div>
                      <div className="text-white font-medium">{win.user}</div>
                      <div className="text-xs text-[#88A0BF]">Played {win.game}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-bold ${win.color}`}>{win.amount}</div>
                    <div className="text-xs text-[#88A0BF]">{win.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* VIP Perks Section */}
        <div className="w-full mt-32 mb-10 rounded-[40px] bg-gradient-to-br from-[#131D2F] to-[#0A101C] border border-[#A581DF]/20 p-10 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#A581DF]/10 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
            <div className="flex-1">
              <div className="inline-block px-4 py-1.5 rounded-full bg-[#A581DF]/10 text-[#A581DF] text-sm font-bold tracking-wider uppercase mb-6">
                Exclusive Access
              </div>
              <h2 className="text-4xl font-bold text-white mb-6">VIP High Roller Lobby</h2>
              <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
                Unlock the ultimate eChip experience. VIP members gain access to exclusive private tables, zero-fee withdrawals, and a dedicated 24/7 concierge service.
              </p>
              <ul className="space-y-4 mb-8">
                {['$100k+ Table Limits', 'Instant Rakeback Rewards', 'Private OTC Trading Desk'].map((perk, i) => (
                  <li key={i} className="flex items-center gap-3 text-white">
                    <div className="w-6 h-6 rounded-full bg-[#A581DF]/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#A581DF]" />
                    </div>
                    {perk}
                  </li>
                ))}
              </ul>
              <button className="px-8 py-4 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors">
                View VIP Requirements
              </button>
            </div>
            <div className="flex-1 w-full max-w-[400px]">
              <div className="aspect-square rounded-full border border-dashed border-[#A581DF]/30 relative flex items-center justify-center p-8">
                <div className="absolute inset-0 bg-[#A581DF]/5 rounded-full animate-pulse" />
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#131D2F] to-black border border-[#A581DF]/20 flex items-center justify-center relative z-10 shadow-[0_0_50px_rgba(165,129,223,0.2)]">
                  <div className="text-center">
                    <Trophy className="w-16 h-16 text-[#A581DF] mx-auto mb-4" />
                    <div className="text-2xl font-bold text-white">Black Tier</div>
                    <div className="text-[#88A0BF] text-sm">Invitation Only</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
