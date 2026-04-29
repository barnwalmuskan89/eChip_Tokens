import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";

export default function GamePages() {
  const games = [
    {
      title: "Web3 Roulette",
      category: "Table Games",
      rtp: "97.3%",
      image: "https://images.unsplash.com/photo-1606167668584-78701c57f13d?q=80&w=800&auto=format&fit=crop",
      color: "from-red-500/20 to-red-900/20",
      border: "hover:border-red-500/50"
    },
    {
      title: "Crypto Blackjack",
      category: "Card Games",
      rtp: "99.5%",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop",
      color: "from-blue-500/20 to-blue-900/20",
      border: "hover:border-blue-500/50"
    },
    {
      title: "Neon Slots",
      category: "Slots",
      rtp: "96.5%",
      image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?q=80&w=800&auto=format&fit=crop",
      color: "from-purple-500/20 to-purple-900/20",
      border: "hover:border-purple-500/50"
    },
    {
      title: "DeFi Baccarat",
      category: "Table Games",
      rtp: "98.9%",
      image: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?q=80&w=800&auto=format&fit=crop",
      color: "from-emerald-500/20 to-emerald-900/20",
      border: "hover:border-emerald-500/50"
    }
  ];

  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16 animate-in slide-in-from-bottom-8 duration-700 fade-in flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[600px]">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">Games</span>
            </h1>
            <p className="text-lg text-[#88A0BF] leading-relaxed">
              Explore our suite of fully on-chain, provably fair casino games. High RTPs, zero house manipulation, and instant payouts direct to your wallet.
            </p>
          </div>
          <Link to="/app/gaming" className="shrink-0 px-6 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white font-bold hover:bg-[rgba(255,255,255,0.1)] transition-colors flex items-center gap-2">
            View All Games <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {games.map((game, index) => (
            <div key={index} className={`group flex flex-col rounded-[32px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] ${game.border} transition-all duration-500 overflow-hidden relative animate-in slide-in-from-bottom-12 duration-700 fade-in`} style={{ animationDelay: `${index * 100}ms` }}>
              
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-overlay z-10" />

              <div className="w-full h-[250px] relative overflow-hidden bg-black">
                <img 
                  src={game.image} 
                  alt={game.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131D2F] to-transparent z-10" />
                <div className="absolute top-6 left-6 z-20">
                  <span className="px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white text-xs font-bold uppercase tracking-wider shadow-xl">
                    {game.category}
                  </span>
                </div>
              </div>

              <div className="p-8 relative z-20 -mt-10">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-3xl font-bold text-white group-hover:text-[#4DA3FF] transition-colors">{game.title}</h3>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#10B981]/10 text-[#10B981] font-bold text-sm border border-[#10B981]/20">
                    <Star className="w-3.5 h-3.5 fill-current" /> RTP: {game.rtp}
                  </div>
                </div>
                
                <p className="text-[#88A0BF] mb-8 leading-relaxed">
                  Immerse yourself in a fully transparent gaming experience. Built on smart contracts, ensuring the house never has an unfair advantage.
                </p>

                <div className="flex items-center justify-between border-t border-[rgba(255,255,255,0.05)] pt-6">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] opacity-70 hover:opacity-100 transition-opacity">
                    <img 
                      src="https://avatars.githubusercontent.com/u/36186835?s=200&v=4" 
                      alt="CertiK Logo" 
                      className="w-4 h-4 rounded-full object-cover"
                    />
                    <span className="text-white/80 text-xs font-bold tracking-wide">CertiK Audited</span>
                  </div>
                  <Link to="/app/gaming" className="text-[#4DA3FF] font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                    Play Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Fairness Mechanics Section */}
        <div className="mt-32 w-full">
          <div className="text-center max-w-[800px] mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">How Provably Fair Works</h2>
            <p className="text-[#88A0BF] text-lg">
              We use verifiable cryptography to ensure that neither the players nor the house can know the outcome of a game before it resolves.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Server Seed Generation", desc: "Our server generates a secure random seed and provides you with its cryptographic hash before you bet." },
              { step: "02", title: "Client Seed Input", desc: "Your browser automatically generates a client seed, ensuring you have direct influence over the final outcome." },
              { step: "03", title: "On-Chain Resolution", desc: "The smart contract merges both seeds via SHA-256 to produce a deterministically fair, unalterable result." }
            ].map((mech, i) => (
              <div key={i} className="p-8 rounded-3xl bg-[#131D2F]/30 border border-[rgba(255,255,255,0.05)] relative overflow-hidden">
                <div className="text-7xl font-extrabold text-[rgba(255,255,255,0.02)] absolute -top-4 -right-4 pointer-events-none">
                  {mech.step}
                </div>
                <div className="w-12 h-12 rounded-full bg-[#4DA3FF]/10 text-[#4DA3FF] font-bold flex items-center justify-center mb-6 relative z-10">
                  {mech.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-4 relative z-10">{mech.title}</h3>
                <p className="text-[#88A0BF] leading-relaxed relative z-10">{mech.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Games Teaser */}
        <div className="mt-32 w-full p-12 rounded-[40px] bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[#0E1625]/90 backdrop-blur-sm" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="px-4 py-1.5 rounded-full border border-white/20 text-white font-bold text-sm uppercase tracking-widest mb-6">
              Coming Q4 2026
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">eChip Sportsbook</h2>
            <p className="text-lg text-white/70 max-w-[600px] mb-10">
              Get ready for decentralised, peer-to-peer sports betting. Bet on live NFL, Premier League, and NBA games entirely on-chain with zero counterparty risk.
            </p>
            <button className="px-8 py-4 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors">
              Join the Waitlist
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
