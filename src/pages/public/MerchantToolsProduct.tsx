import { Briefcase, Settings2, Database, ShieldCheck, Code } from "lucide-react";
import { Link } from "react-router-dom";

export default function MerchantToolsProduct() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* Hero Section */}
        <div className="flex flex-col items-center text-center max-w-[900px] mx-auto mb-32 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#131D2F] border border-[rgba(255,255,255,0.05)] text-[#10B981] text-sm font-bold tracking-wide uppercase mb-6 shadow-xl">
            <Briefcase className="w-4 h-4" /> B2B Solutions
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            Power your platform with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-[#4DA3FF]">eChip Protocol</span>
          </h1>
          <p className="text-xl text-[#88A0BF] mb-10 leading-relaxed font-light">
            White-label our gaming engine, tap into our shared liquidity pools, and accept Web3 payments natively. The ultimate infrastructure for modern iGaming operators.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#10B981] to-[#4DA3FF] text-white font-bold hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-2">
              Talk to Sales
            </button>
            <Link to="/developers/api" className="px-8 py-4 rounded-xl bg-[#131D2F] border border-[rgba(255,255,255,0.1)] text-white font-bold hover:bg-[#1a263c] transition-colors flex items-center justify-center gap-2">
              <Code className="w-5 h-5" /> View API Docs
            </Link>
          </div>
        </div>

        {/* B2B Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {[
            { 
              icon: <Settings2 className="w-8 h-8 text-[#10B981]" />, 
              title: "White-Label Casino", 
              desc: "Embed our entire suite of Provably Fair games directly into your own UI. You control the frontend, we handle the blockchain resolution." 
            },
            { 
              icon: <Database className="w-8 h-8 text-[#4DA3FF]" />, 
              title: "Shared Liquidity", 
              desc: "Don't worry about paying out massive wins. Tap into the decentralized eChip liquidity pools that guarantee payouts for any bet size." 
            },
            { 
              icon: <ShieldCheck className="w-8 h-8 text-[#A581DF]" />, 
              title: "Compliance Engine", 
              desc: "Offload AML and KYC screening to us. Our APIs automatically flag suspicious deposits and generate automated SAR reports." 
            },
          ].map((feat, i) => (
            <div key={i} className="p-10 rounded-[40px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] hover:bg-[#131D2F] transition-colors group relative overflow-hidden animate-in slide-in-from-bottom-12 duration-700 fade-in" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[50px] rounded-full group-hover:bg-[#10B981]/10 transition-colors pointer-events-none" />
              <div className="w-16 h-16 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] flex items-center justify-center mb-8 relative z-10 group-hover:scale-110 transition-transform">
                {feat.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{feat.title}</h3>
              <p className="text-[#88A0BF] leading-relaxed relative z-10">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* Dashboard Mockup Section */}
        <div className="w-full rounded-[40px] bg-gradient-to-b from-[#131D2F] to-[#0A101C] border border-[#10B981]/20 p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#10B981]/10 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="flex-1 relative z-10">
             <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Powerful Back-Office</h2>
             <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed max-w-[500px]">
               Every merchant gets access to the eChip Sentinel Dashboard. Monitor GGR (Gross Gaming Revenue), analyze player retention, and process manual KYC overrides all in one place.
             </p>
             <ul className="space-y-4 mb-8">
                {['Real-time Revenue Analytics', 'Player Risk Scoring', 'Automated Payout Rules'].map((perk, i) => (
                  <li key={i} className="flex items-center gap-3 text-white font-medium">
                    <div className="w-5 h-5 rounded-full bg-[#10B981]/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#10B981]" />
                    </div>
                    {perk}
                  </li>
                ))}
              </ul>
          </div>

          <div className="flex-1 w-full relative z-10">
            <div className="w-full aspect-[4/3] rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#0A101C] overflow-hidden shadow-2xl relative">
              {/* Fake Dashboard UI */}
              <div className="absolute top-0 left-0 right-0 h-12 bg-[#131D2F] border-b border-[rgba(255,255,255,0.05)] flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="mt-12 p-6 flex flex-col gap-4">
                <div className="flex gap-4">
                   <div className="h-24 flex-1 bg-[#131D2F] rounded-xl border border-[rgba(255,255,255,0.02)] p-4 flex flex-col justify-end">
                     <div className="w-8 h-2 bg-[#10B981]/50 rounded-full mb-2" />
                     <div className="w-16 h-4 bg-white/20 rounded-full" />
                   </div>
                   <div className="h-24 flex-1 bg-[#131D2F] rounded-xl border border-[rgba(255,255,255,0.02)] p-4 flex flex-col justify-end">
                     <div className="w-8 h-2 bg-[#4DA3FF]/50 rounded-full mb-2" />
                     <div className="w-20 h-4 bg-white/20 rounded-full" />
                   </div>
                </div>
                <div className="h-40 w-full bg-[#131D2F] rounded-xl border border-[rgba(255,255,255,0.02)] p-4 flex items-end gap-2">
                  {[40, 70, 45, 90, 65, 100, 80].map((h, i) => (
                    <div key={i} className="flex-1 bg-gradient-to-t from-[#10B981]/20 to-[#10B981]/80 rounded-t-sm" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Liquidity & Node Routing Map */}
        <div className="w-full mt-32 mb-32 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Global Liquidity Routing</h2>
            <p className="text-[#88A0BF] text-lg">Sub-second transaction propagation across our worldwide edge nodes.</p>
          </div>
          
          <div className="w-full aspect-[21/9] rounded-[40px] bg-[#0A101C] border border-[rgba(255,255,255,0.05)] relative overflow-hidden flex items-center justify-center p-8 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-no-repeat bg-center bg-cover opacity-90 mix-blend-screen">
            <div className="absolute inset-0 bg-[#0E1625]/80 backdrop-blur-[2px]" />
            
            {/* Fake Nodes */}
            <div className="relative z-10 w-full h-full">
              {[
                { top: '30%', left: '20%', label: 'US-East (Primary)' },
                { top: '45%', left: '48%', label: 'EU-Central (Compute)' },
                { top: '60%', left: '75%', label: 'AP-South (Liquidity)' },
                { top: '25%', left: '80%', label: 'AP-Northeast (Backup)' },
              ].map((node, i) => (
                <div key={i} className="absolute flex flex-col items-center" style={{ top: node.top, left: node.left }}>
                  <div className="w-4 h-4 rounded-full bg-[#10B981] animate-ping absolute opacity-50" />
                  <div className="w-4 h-4 rounded-full bg-[#10B981] relative z-10 border-2 border-black" />
                  <div className="mt-2 px-2 py-1 rounded bg-black/80 backdrop-blur-md border border-[rgba(255,255,255,0.1)] text-white text-[10px] font-mono whitespace-nowrap">
                    {node.label}
                  </div>
                </div>
              ))}

              {/* Connecting SVG Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ filter: 'drop-shadow(0 0 8px rgba(16,185,129,0.5))' }}>
                 <path d="M 20% 30% Q 35% 20% 48% 45%" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="5,5" className="animate-[dash_20s_linear_infinite]" opacity="0.5" />
                 <path d="M 48% 45% Q 60% 65% 75% 60%" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="5,5" className="animate-[dash_20s_linear_infinite]" opacity="0.5" />
                 <path d="M 48% 45% Q 65% 25% 80% 25%" fill="none" stroke="#4DA3FF" strokeWidth="2" strokeDasharray="5,5" className="animate-[dash_20s_linear_infinite]" opacity="0.5" />
              </svg>
            </div>
          </div>
        </div>

        {/* Smart Contract Revenue Splits */}
        <div className="w-full mb-16 rounded-[40px] bg-[#131D2F]/40 border border-[#4DA3FF]/20 p-10 md:p-16 flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#4DA3FF]/10 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="flex-1 w-full relative z-10">
            <div className="p-8 rounded-3xl bg-[#0A101C] border border-[rgba(255,255,255,0.05)] shadow-2xl font-mono text-sm text-[#EBF3FF] overflow-x-auto">
              <div className="text-[#88A0BF] mb-4">// Smart Contract snippet for automated GGR sharing</div>
              <div className="text-yellow-400">function</div> <span className="text-blue-400">settleGame</span>(uint256 gameId) <div className="text-yellow-400 inline">external</div> {'{'}
              <div className="pl-4 mt-2">
                <div className="text-[#88A0BF]">// 1. Calculate Gross Gaming Revenue</div>
                uint256 ggr = calculateGGR(gameId);<br/><br/>
                <div className="text-[#88A0BF]">// 2. Instantly split funds</div>
                uint256 merchantShare = (ggr * 70) / 100;<br/>
                uint256 echipShare = (ggr * 30) / 100;<br/><br/>
                <div className="text-[#88A0BF]">// 3. Route to respective wallets</div>
                payable(merchantVault).transfer(merchantShare);<br/>
                payable(echipTreasury).transfer(echipShare);
              </div>
              {'}'}
            </div>
          </div>

          <div className="flex-1 relative z-10">
            <h2 className="text-4xl font-bold text-white mb-6">Trustless Revenue Splits</h2>
            <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
              No more waiting 30 days for an invoice to clear. When you operate a game using the eChip API, our smart contracts automatically calculate the Gross Gaming Revenue (GGR) and instantly route your 70% share to your treasury wallet in real-time.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)]">
                <div className="w-12 h-12 rounded-full bg-[#10B981]/20 flex items-center justify-center font-bold text-[#10B981]">70%</div>
                <div className="text-white font-medium">Merchant Share (Instant)</div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)]">
                <div className="w-12 h-12 rounded-full bg-[#4DA3FF]/20 flex items-center justify-center font-bold text-[#4DA3FF]">30%</div>
                <div className="text-white font-medium">eChip Protocol Fee</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
