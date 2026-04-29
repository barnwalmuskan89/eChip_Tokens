import { Coins, Flame, Lock, Vote, TrendingUp } from "lucide-react";

export default function TokenEcosystem() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* Hero Section */}
        <div className="flex flex-col items-center text-center mb-32 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#4DA3FF] to-[#A581DF] p-1 shadow-[0_0_80px_rgba(165,129,223,0.4)] mb-8 animate-[spin_10s_linear_infinite]">
            <div className="w-full h-full bg-[#0A101C] rounded-full flex items-center justify-center">
              <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">eC</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">$eCHIP</span> Token
          </h1>
          <p className="text-xl text-[#88A0BF] mb-10 max-w-[700px]">
            The native utility and governance asset powering the entire eChip ecosystem. Stake for yield, vote on proposals, and enjoy zero-fee gaming.
          </p>
          <div className="flex gap-4">
            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#4DA3FF] to-[#A581DF] text-white font-bold hover:shadow-[0_0_30px_rgba(77,163,255,0.3)] transition-all">
              Buy $eCHIP
            </button>
            <button className="px-8 py-4 rounded-xl bg-[#131D2F] border border-[rgba(255,255,255,0.1)] text-white font-bold hover:bg-[#1a263c] transition-colors">
              Read Whitepaper
            </button>
          </div>
        </div>

        {/* Core Utility Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
          {[
            { icon: <Coins className="w-6 h-6 text-yellow-400" />, title: "Rakeback Multipliers", desc: "Hold $eCHIP to permanently boost your casino rakeback up to 3x." },
            { icon: <Vote className="w-6 h-6 text-[#4DA3FF]" />, title: "DAO Governance", desc: "Vote on which new games to build, fee structures, and treasury allocations." },
            { icon: <Lock className="w-6 h-6 text-[#10B981]" />, title: "Staking Yields", desc: "Lock your tokens to earn a passive share of the platform's global GGR." },
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-[32px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] hover:bg-[#131D2F] transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-[#88A0BF] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Tokenomics Chart Section */}
        <div className="w-full mb-32 flex flex-col lg:flex-row items-center gap-16 p-10 md:p-16 rounded-[40px] bg-gradient-to-b from-[#131D2F] to-[#0A101C] border border-[#A581DF]/20 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-96 h-96 bg-[#A581DF]/10 blur-[100px] rounded-full pointer-events-none" />
           <div className="flex-1 w-full relative z-10 flex justify-center">
             <div className="w-[300px] h-[300px] rounded-full border-[40px] border-[#131D2F] relative shadow-[0_0_50px_rgba(0,0,0,0.5)]">
               {/* CSS Donut Chart Segments */}
               <div className="absolute inset-[-40px] rounded-full border-[40px] border-[#4DA3FF] opacity-80" style={{ clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%, 100% 50%)' }} />
               <div className="absolute inset-[-40px] rounded-full border-[40px] border-[#A581DF] opacity-80" style={{ clipPath: 'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)' }} />
               <div className="absolute inset-[-40px] rounded-full border-[40px] border-[#10B981] opacity-80" style={{ clipPath: 'polygon(50% 50%, 50% 100%, 0% 100%)' }} />
               <div className="absolute inset-[-40px] rounded-full border-[40px] border-yellow-500 opacity-80" style={{ clipPath: 'polygon(50% 50%, 0% 100%, 0% 0%, 50% 0%)' }} />
               
               <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                 <div className="text-sm text-[#88A0BF]">Total Supply</div>
                 <div className="text-2xl font-bold text-white">1,000,000,000</div>
               </div>
             </div>
           </div>
           <div className="flex-1 w-full relative z-10">
             <h2 className="text-4xl font-bold text-white mb-8">Fair Launch Tokenomics</h2>
             <div className="space-y-6">
                {[
                  { label: "Community Ecosystem & Rewards", pct: "40%", color: "bg-yellow-500" },
                  { label: "Liquidity Pools (DEX/CEX)", pct: "25%", color: "bg-[#4DA3FF]" },
                  { label: "Core Team (2yr Cliff)", pct: "20%", color: "bg-[#A581DF]" },
                  { label: "Marketing & Partnerships", pct: "15%", color: "bg-[#10B981]" }
                ].map((stat, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full ${stat.color} shadow-[0_0_10px_currentColor]`} />
                      <span className="text-white font-medium">{stat.label}</span>
                    </div>
                    <span className="text-2xl font-bold text-white">{stat.pct}</span>
                  </div>
                ))}
             </div>
           </div>
        </div>

        {/* Deflationary Burn Mechanics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
           <div className="p-12 rounded-[40px] bg-[#131D2F]/50 border border-red-500/20 relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-500/10 blur-[80px] rounded-full pointer-events-none" />
              <Flame className="w-16 h-16 text-red-500 mb-8 relative z-10" />
              <h2 className="text-3xl font-bold text-white mb-4 relative z-10">Buyback & Burn</h2>
              <p className="text-[#88A0BF] text-lg leading-relaxed relative z-10">
                10% of all Gross Gaming Revenue generated on the platform is automatically used by smart contracts to buy $eCHIP off the open market and permanently burn it, constantly reducing total supply.
              </p>
           </div>
           
           <div className="p-12 rounded-[40px] bg-[#131D2F]/50 border border-[#10B981]/20 relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#10B981]/10 blur-[80px] rounded-full pointer-events-none" />
              <TrendingUp className="w-16 h-16 text-[#10B981] mb-8 relative z-10" />
              <h2 className="text-3xl font-bold text-white mb-4 relative z-10">Auto-Compounding</h2>
              <p className="text-[#88A0BF] text-lg leading-relaxed relative z-10">
                Stakers don't need to waste gas claiming rewards. The eChip staking vault utilizes auto-compounding mechanics to reinvest your daily yield directly back into your principal position.
              </p>
           </div>
        </div>

        {/* Token Release Schedule */}
        <div className="w-full mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">4-Year Vesting Schedule</h2>
            <p className="text-[#88A0BF] text-lg">Transparent unlocks to protect the community from inflation.</p>
          </div>
          
          <div className="p-8 md:p-12 rounded-[40px] bg-[#131D2F]/30 border border-[rgba(255,255,255,0.05)] relative overflow-hidden">
            <div className="flex flex-col md:flex-row gap-4 h-[300px] items-end justify-between px-4 pb-10 border-b border-[rgba(255,255,255,0.1)] relative">
              
              <div className="absolute top-10 left-10 text-white/20 font-bold text-6xl tracking-tighter">EMISSION CURVE</div>

              {/* Fake Bar Chart */}
              {[
                { year: "Year 1", h: "30%", color: "from-[#4DA3FF] to-[#A581DF]" },
                { year: "Year 2", h: "55%", color: "from-[#4DA3FF] to-[#A581DF]" },
                { year: "Year 3", h: "80%", color: "from-[#4DA3FF] to-[#A581DF]" },
                { year: "Year 4", h: "100%", color: "from-[#4DA3FF] to-[#A581DF]" },
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-4 z-10 group relative w-full">
                  <div className={`w-full max-w-[120px] rounded-t-xl bg-gradient-to-t ${bar.color} opacity-70 group-hover:opacity-100 transition-all cursor-pointer`} style={{ height: bar.h }}>
                    <div className="w-full h-1 bg-white/50 rounded-t-xl" />
                  </div>
                  <div className="absolute -bottom-8 text-white font-bold">{bar.year}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center mt-12 text-[#88A0BF] text-sm">
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-[#4DA3FF] rounded-full" /> TGE (10% Unlock)</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-[#A581DF] rounded-full" /> 12-Month Cliff for Core Team</div>
            </div>
          </div>
        </div>

        {/* Live DAO Treasury */}
        <div className="w-full mb-16 flex flex-col lg:flex-row items-center gap-12 p-10 md:p-16 rounded-[40px] bg-gradient-to-r from-[#131D2F] to-[#0A101C] border border-[#10B981]/20">
          <div className="flex-1 w-full">
            <div className="inline-block px-4 py-1.5 rounded-full bg-[#10B981]/10 text-[#10B981] text-sm font-bold tracking-wider uppercase mb-6">
              On-Chain Transparency
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">DAO Treasury Holdings</h2>
            <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
              Every dollar generated by the protocol is verifiable on-chain. The DAO Treasury manages the liquidity pools and funds ecosystem grants based on community snapshot votes.
            </p>
            <div className="text-5xl font-extrabold text-white mb-2">$42,845,190</div>
            <div className="text-[#10B981] font-medium">+12.4% 30d Growth</div>
          </div>
          
          <div className="flex-1 w-full bg-[#0A101C] rounded-3xl border border-[rgba(255,255,255,0.05)] shadow-2xl overflow-hidden">
            <div className="h-12 bg-[#131D2F] border-b border-[rgba(255,255,255,0.05)] flex items-center px-6">
              <span className="text-xs text-white/50 uppercase tracking-widest font-bold">Asset Breakdown</span>
            </div>
            <div className="p-6 space-y-4">
              {[
                { asset: "USDC", amount: "24,500,000", pct: "58%", color: "bg-[#2775CA]" },
                { asset: "WETH", amount: "4,120", pct: "32%", color: "bg-[#627EEA]" },
                { asset: "eCHIP", amount: "84,000,000", pct: "10%", color: "bg-[#A581DF]" },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-[rgba(255,255,255,0.02)] hover:bg-[rgba(255,255,255,0.05)] transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white text-xs ${row.color}`}>
                      {row.asset.substring(0,1)}
                    </div>
                    <span className="text-white font-bold">{row.asset}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-mono">{row.amount}</div>
                    <div className="text-xs text-[#88A0BF]">{row.pct} of Portfolio</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
