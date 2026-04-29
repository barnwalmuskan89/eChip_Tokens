import { Coins, Zap, Shield, TrendingUp, Lock, RefreshCw } from "lucide-react";

export default function Token() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] flex flex-col items-center pt-24 pb-32 overflow-hidden">
      
      {/* Background Effects */}
      <div className="absolute top-[-10%] left-[50%] translate-x-[-50%] w-[800px] h-[800px] bg-[#4DA3FF] opacity-10 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-[1280px] px-8 flex flex-col items-center z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-[800px] gap-6 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <div className="px-3 py-1 rounded-full bg-[rgba(77,163,255,0.1)] border border-[rgba(77,163,255,0.2)] text-[#4DA3FF] text-[12px] font-semibold tracking-wide uppercase flex items-center gap-2">
            <Coins className="w-4 h-4" /> ECHIP Utility Token
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
            Powering the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">Gaming Finance</span>
          </h1>
          <p className="text-lg md:text-xl text-[#88A0BF] max-w-[600px]">
            The native utility and governance token of the eChip ecosystem. Stake, play, and earn with zero gas fees.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full mt-20 animate-in slide-in-from-bottom-12 duration-1000 fade-in delay-200">
          {[
            { label: "Total Supply", value: "1,000,000,000" },
            { label: "Circulating", value: "250,000,000" },
            { label: "Market Cap", value: "$42.5M" },
            { label: "Holders", value: "12,450+" }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center p-6 rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.04)] transition-colors group">
              <span className="text-3xl font-bold text-white mb-2 group-hover:text-[#4DA3FF] transition-colors">{stat.value}</span>
              <span className="text-sm text-[#88A0BF] uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Utilities Section */}
        <div className="w-full mt-32 flex flex-col gap-12">
          <h2 className="text-3xl font-semibold text-white text-center">Token Utility</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Zap className="w-6 h-6 text-[#4DA3FF]" />, title: "Zero-Fee Payments", desc: "Use eChip to instantly transfer funds globally within the ecosystem with absolutely no gas or transaction fees." },
              { icon: <TrendingUp className="w-6 h-6 text-[#A581DF]" />, title: "Staking Rewards", desc: "Lock your tokens in the protocol to earn passive yields up to 12% APY paid out daily." },
              { icon: <Shield className="w-6 h-6 text-[#22C55E]" />, title: "Governance", desc: "Vote on platform upgrades, new game additions, and treasury distributions via the DAO." },
              { icon: <Lock className="w-6 h-6 text-[#F5B13D]" />, title: "Premium Access", desc: "Holders get exclusive access to high-roller rooms, VIP tournaments, and beta feature testing." },
              { icon: <RefreshCw className="w-6 h-6 text-[#EF4444]" />, title: "Deflationary Mechanics", desc: "A portion of platform revenues is used to buy back and burn eChip quarterly." },
              { icon: <Coins className="w-6 h-6 text-[#4DA3FF]" />, title: "In-Game Currency", desc: "The primary base asset for all provably fair games integrated within the eChip platform." }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] flex flex-col items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 rounded-xl bg-[rgba(255,255,255,0.05)] flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="text-[#88A0BF] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
