import { Code2, Package, ArrowRight, CheckSquare } from "lucide-react";
import { Link } from "react-router-dom";

export default function SDKs() {
  const sdks = [
    {
      language: "Node.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      install: "npm install @echip/node",
      desc: "Our official Node.js wrapper for the eChip REST API. Supports TypeScript out of the box with full type definitions.",
      color: "from-green-500/20"
    },
    {
      language: "React / React Native",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      install: "npm install @echip/react",
      desc: "React hooks and pre-built UI components for wallet connection, balances, and instant crypto checkouts.",
      color: "from-blue-500/20"
    },
    {
      language: "Python",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      install: "pip install echip-python",
      desc: "Ideal for backend data analysis, automated payouts, and data science integration into your gaming platform.",
      color: "from-yellow-500/20"
    },
    {
      language: "Go",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
      install: "go get github.com/echip/echip-go",
      desc: "High-performance, strongly-typed Go library. Perfect for high-frequency trading or gaming backend logic.",
      color: "from-cyan-500/20"
    }
  ];

  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-[800px] mx-auto mb-20 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <div className="w-16 h-16 rounded-2xl bg-[#131D2F] border border-[rgba(255,255,255,0.05)] flex items-center justify-center mb-6 shadow-2xl">
            <Package className="w-8 h-8 text-[#A581DF]" />
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
            Official <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">SDKs</span>
          </h1>
          <p className="text-lg text-[#88A0BF] leading-relaxed">
            Don't reinvent the wheel. Use our officially supported, deeply tested client libraries to integrate eChip into your tech stack natively.
          </p>
        </div>

        {/* SDK Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {sdks.map((sdk, i) => (
            <div key={i} className="p-8 rounded-[32px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] hover:border-[#4DA3FF]/30 transition-all duration-300 group relative overflow-hidden animate-in slide-in-from-bottom-12 duration-700 fade-in" style={{ animationDelay: `${i * 100}ms` }}>
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl ${sdk.color} to-transparent blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
              
              <div className="flex items-start justify-between mb-8 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center p-2.5">
                    <img src={sdk.icon} alt={sdk.language} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{sdk.language}</h3>
                </div>
                <Link to="#" className="p-2 rounded-full bg-white/5 text-[#88A0BF] hover:bg-white/10 hover:text-white transition-colors">
                  <ArrowRight className="w-5 h-5 -rotate-45" />
                </Link>
              </div>

              <div className="bg-[#0A101C] rounded-xl p-4 flex items-center justify-between border border-[rgba(255,255,255,0.05)] mb-6 relative z-10 font-mono text-sm group-hover:border-[#4DA3FF]/20 transition-colors">
                <div className="flex items-center gap-3 text-[#EBF3FF]">
                  <span className="text-[#88A0BF]">$</span>
                  {sdk.install}
                </div>
              </div>

              <p className="text-[#88A0BF] leading-relaxed relative z-10">
                {sdk.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Contribute Banner */}
        <div className="w-full rounded-[32px] bg-gradient-to-r from-[#131D2F] to-[#0A101C] border border-[#4DA3FF]/20 p-10 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 animate-in slide-in-from-bottom-12 duration-700 delay-300 fade-in relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-64 h-64 bg-[#A581DF]/10 blur-[80px] rounded-full pointer-events-none" />
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <Code2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Open Source Community</h3>
              <p className="text-[#88A0BF] max-w-[500px]">Looking for Ruby, PHP, or Rust? Check out our community-maintained libraries on GitHub or contribute your own.</p>
            </div>
          </div>
          <button className="shrink-0 px-8 py-4 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors relative z-10">
            View GitHub Org
          </button>
        </div>

        {/* Code Once Deploy Anywhere Section */}
        <div className="w-full mt-32 mb-16">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Code Once. Deploy Anywhere.</h2>
            <p className="text-[#88A0BF] text-lg">Our universal SDK abstracts away blockchain complexities.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Visual Diagram */}
            <div className="relative h-[400px] w-full bg-[#131D2F]/30 rounded-[40px] border border-[rgba(255,255,255,0.05)] overflow-hidden flex flex-col items-center justify-center p-8">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#4DA3FF]/10 blur-[80px] rounded-full pointer-events-none" />
              
              <div className="flex w-full items-center justify-between relative z-10">
                <div className="flex flex-col gap-4">
                  {['React', 'Vue', 'Next.js'].map(tech => (
                    <div key={tech} className="px-6 py-3 rounded-xl bg-[#0A101C] border border-[#4DA3FF]/20 text-white font-medium text-center shadow-[0_0_20px_rgba(77,163,255,0.1)]">
                      {tech}
                    </div>
                  ))}
                </div>
                
                <div className="flex-1 px-4">
                  <div className="h-0.5 w-full bg-gradient-to-r from-[#4DA3FF] via-[#A581DF] to-[#10B981] relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-[#131D2F] border border-[rgba(255,255,255,0.1)] text-xs text-white font-bold tracking-widest uppercase">
                      eChip SDK
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  {['Ethereum', 'Polygon', 'Arbitrum'].map(chain => (
                    <div key={chain} className="px-6 py-3 rounded-xl bg-[#0A101C] border border-[#10B981]/20 text-white font-medium text-center shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                      {chain}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Features List */}
            <div className="flex flex-col gap-8 lg:pl-10">
              {[
                { title: "Automatic Network Switching", desc: "The SDK automatically prompts the user's wallet to switch to the correct Layer-2 network if they are on the wrong chain." },
                { title: "Gas Estimation & Sponsorship", desc: "Optionally sponsor gas fees for your users natively through the SDK using Biconomy paymasters." },
                { title: "Built-in UI Components", desc: "Drop in our pre-styled <PaymentModal /> or <ConnectWallet /> components to save weeks of frontend work." }
              ].map((feat, i) => (
                <div key={i} className="flex gap-5">
                  <div className="w-12 h-12 rounded-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] flex items-center justify-center shrink-0">
                    <CheckSquare className="w-5 h-5 text-[#4DA3FF]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{feat.title}</h3>
                    <p className="text-[#88A0BF] leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Developer Adoption Metrics */}
        <div className="w-full mt-32 mb-10 rounded-[40px] bg-gradient-to-r from-[#4DA3FF]/10 to-[#A581DF]/10 border border-[rgba(255,255,255,0.05)] p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-[rgba(255,255,255,0.05)]">
            {[
              { metric: "12M+", label: "Monthly API Calls" },
              { metric: "4,500+", label: "Active Developers" },
              { metric: "99.99%", label: "Uptime SLA" },
              { metric: "<50ms", label: "Avg Response Time" },
            ].map((stat, i) => (
              <div key={i} className="text-center px-4">
                <div className="text-4xl md:text-5xl font-extrabold text-white mb-2">{stat.metric}</div>
                <div className="text-[#88A0BF] font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
