import { Monitor, Zap, Shield, Globe, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function WebAppProduct() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-32 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#131D2F] border border-[rgba(255,255,255,0.05)] text-[#4DA3FF] text-sm font-bold tracking-wide uppercase mb-6 shadow-xl">
              <Monitor className="w-4 h-4" /> Browser Native
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
              The full casino <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">in your browser</span>
            </h1>
            <p className="text-xl text-[#88A0BF] mb-10 leading-relaxed font-light max-w-[600px] mx-auto lg:mx-0">
              No downloads. No installations. Access our entire suite of games, real-time sportsbooks, and portfolio management directly from Chrome, Safari, or Brave.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link to="/app" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#4DA3FF] text-white font-bold hover:bg-[#3b8deb] transition-colors flex items-center justify-center gap-2">
                Launch Web App <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-[600px] lg:max-w-none relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[120%] bg-[#4DA3FF]/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="relative z-10 w-full aspect-video rounded-2xl bg-[#0A101C] border border-[#4DA3FF]/30 shadow-[0_0_50px_rgba(77,163,255,0.2)] overflow-hidden flex items-center justify-center p-4">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop" alt="Web App Interface" className="w-full h-full object-cover rounded-xl opacity-80" />
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {[
            { icon: <Zap className="w-6 h-6 text-[#10B981]" />, title: "Instant Load", desc: "Optimized with WebAssembly for 60FPS gaming performance directly in the DOM." },
            { icon: <Shield className="w-6 h-6 text-[#4DA3FF]" />, title: "Non-Custodial", desc: "Connect via MetaMask, WalletConnect, or Coinbase Wallet. Your keys, your funds." },
            { icon: <Globe className="w-6 h-6 text-[#A581DF]" />, title: "Cross-Platform", desc: "Responsive design guarantees perfect layout whether on a 4K monitor or an iPad." },
            { icon: <Monitor className="w-6 h-6 text-yellow-500" />, title: "Multi-Tab Support", desc: "Play Roulette in one tab while monitoring live sports odds in another." },
          ].map((feat, i) => (
            <div key={i} className="p-8 rounded-[32px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] hover:border-[#4DA3FF]/30 transition-colors animate-in slide-in-from-bottom-12 duration-700 fade-in" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="w-14 h-14 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] flex items-center justify-center mb-6">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
              <p className="text-[#88A0BF] text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* Performance Banner */}
        <div className="w-full rounded-[40px] bg-gradient-to-r from-[#131D2F] to-[#0A101C] border border-[#10B981]/20 p-12 md:p-16 flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#10B981]/10 blur-[80px] rounded-full pointer-events-none" />
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 relative z-10">Optimized for Web3 Speed</h2>
          <p className="text-[#88A0BF] text-lg max-w-[600px] mb-12 relative z-10">
            We built the eChip Web App using React 19 and Vite, paired with dedicated RPC nodes to ensure your blockchain interactions confirm in milliseconds.
          </p>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
             <div className="px-6 py-3 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] font-mono font-bold">12ms Local Latency</div>
             <div className="px-6 py-3 rounded-full bg-[#4DA3FF]/10 border border-[#4DA3FF]/30 text-[#4DA3FF] font-mono font-bold">99.9% Uptime</div>
             <div className="px-6 py-3 rounded-full bg-[#A581DF]/10 border border-[#A581DF]/30 text-[#A581DF] font-mono font-bold">Sub-Graph Indexed</div>
          </div>
        </div>

        {/* Seamless Multi-Window Experience */}
        <div className="mt-32 w-full mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">A Terminal for Traders & Gamers</h2>
            <p className="text-[#88A0BF] text-lg">Tile your views. Never miss a market movement while you play.</p>
          </div>
          
          <div className="w-full aspect-video md:aspect-[21/9] rounded-[40px] bg-[#131D2F]/30 border border-[rgba(255,255,255,0.05)] relative overflow-hidden flex items-center justify-center p-4 md:p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-[#4DA3FF]/5 to-transparent pointer-events-none" />
            
            {/* Window 1: Game */}
            <div className="absolute top-[10%] left-[5%] w-[50%] h-[70%] rounded-2xl bg-[#0A101C] border border-[#4DA3FF]/30 shadow-2xl overflow-hidden z-10 hover:z-30 hover:scale-105 transition-all duration-500">
              <div className="h-8 bg-[#131D2F] border-b border-[rgba(255,255,255,0.05)] flex items-center px-4"><span className="text-xs text-[#88A0BF]">Live Roulette</span></div>
              <img src="https://images.unsplash.com/photo-1606167668584-78701c57f13d?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" alt="Game" />
            </div>

            {/* Window 2: Portfolio */}
            <div className="absolute top-[25%] right-[5%] w-[40%] h-[60%] rounded-2xl bg-[#0A101C] border border-[#A581DF]/30 shadow-2xl overflow-hidden z-20 hover:z-30 hover:scale-105 transition-all duration-500 backdrop-blur-xl">
              <div className="h-8 bg-[#131D2F] border-b border-[rgba(255,255,255,0.05)] flex items-center px-4"><span className="text-xs text-[#88A0BF]">Portfolio Tracker</span></div>
              <div className="p-6">
                <div className="text-[#88A0BF] text-sm mb-1">Total Balance</div>
                <div className="text-3xl font-bold text-white mb-6">$14,294.50</div>
                <div className="h-24 w-full flex items-end gap-1">
                  {[20, 30, 25, 40, 35, 60, 50, 80, 70, 90, 100].map((h, i) => (
                    <div key={i} className="flex-1 bg-gradient-to-t from-[#A581DF]/20 to-[#A581DF] rounded-t-sm" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
            
            {/* Window 3: Chat/Social */}
            <div className="absolute bottom-[5%] left-[20%] w-[35%] h-[40%] rounded-2xl bg-[#0A101C]/90 backdrop-blur-2xl border border-[#10B981]/30 shadow-2xl overflow-hidden z-25 hover:z-30 hover:scale-105 transition-all duration-500">
              <div className="h-8 bg-[#131D2F] border-b border-[rgba(255,255,255,0.05)] flex items-center px-4"><span className="text-xs text-[#88A0BF]">Whale Chat</span></div>
              <div className="p-4 flex flex-col gap-3">
                <div className="flex gap-2 items-center"><div className="w-2 h-2 rounded-full bg-[#10B981]" /><span className="text-xs font-bold text-white">0xMac:</span><span className="text-xs text-[#88A0BF]">Just hit a 10x!</span></div>
                <div className="flex gap-2 items-center"><div className="w-2 h-2 rounded-full bg-yellow-500" /><span className="text-xs font-bold text-white">Degen:</span><span className="text-xs text-[#88A0BF]">Going all in on Red.</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Browser Extension Promo */}
        <div className="w-full rounded-[40px] bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center relative overflow-hidden mb-16">
          <div className="absolute inset-0 bg-[#0E1625]/90 backdrop-blur-md" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between p-12 md:p-16 gap-12">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase mb-6">
                Official Add-on
              </div>
              <h2 className="text-4xl font-bold text-white mb-6">eChip Chrome Extension</h2>
              <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
                Supercharge your web app experience. The eChip extension bypasses annoying MetaMask popups by utilizing Session Keys, allowing for true "One-Click" betting without compromising security.
              </p>
              <button className="px-8 py-4 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors">
                Add to Chrome — It's Free
              </button>
            </div>
            <div className="flex-1 w-full max-w-[400px]">
              <div className="w-full aspect-[3/4] rounded-2xl bg-gradient-to-br from-[#131D2F] to-[#0A101C] border border-[#4DA3FF]/30 shadow-2xl p-6 relative">
                <div className="w-full h-12 bg-[#131D2F] rounded-xl mb-6 flex items-center px-4 border border-[rgba(255,255,255,0.05)]">
                   <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]" />
                   <div className="ml-3 text-white font-bold text-sm">eChip Wallet</div>
                </div>
                <div className="space-y-4">
                  <div className="h-20 rounded-xl border border-[#10B981]/30 bg-[#10B981]/5 flex flex-col justify-center px-4">
                    <div className="text-xs text-[#10B981] font-bold mb-1">Auto-Sign Active</div>
                    <div className="text-sm text-white">Session valid for 2 hours</div>
                  </div>
                  <div className="h-12 bg-white/5 rounded-xl animate-pulse" />
                  <div className="h-12 bg-white/5 rounded-xl animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
