import { ArrowRight, Calendar, Clock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Blog() {
  const featuredPost = {
    category: "Product Update",
    title: "Introducing eChip Wallet v2.0: The Future of Casino Cashiering",
    excerpt: "We're thrilled to announce the biggest update to the eChip platform yet. Experience lightning-fast deposits, zero-gas withdrawals, and our brand new dark-mode interface designed for high-volume players.",
    date: "April 24, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1621504450181-5d356f61d307?q=80&w=1200&auto=format&fit=crop"
  };

  const recentPosts = [
    {
      category: "Tokenomics",
      title: "Understanding the eChip Deflationary Burn Mechanism",
      excerpt: "A deep dive into how our smart contracts automatically buy and burn $ECHIP tokens with every casino integration, creating sustainable long-term value.",
      date: "April 18, 2026",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?q=80&w=800&auto=format&fit=crop"
    },
    {
      category: "Partnership",
      title: "eChip Integrates with Global Gaming Giant BetMax",
      excerpt: "Our latest API partnership brings instant web3 settlements to over 2 million active daily players across the BetMax global network.",
      date: "April 12, 2026",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
    },
    {
      category: "Developer Guide",
      title: "Building a Web3 Roulette Game with the eChip SDK",
      excerpt: "Step-by-step tutorial on integrating the eChip wallet adapter into your React game client for seamless on-chain betting.",
      date: "April 05, 2026",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop"
    },
    {
      category: "Security",
      title: "Our Q1 Smart Contract Audit Results by CertiK",
      excerpt: "Transparency is our priority. Read the full security analysis and breakdown of our updated staking and treasury contracts.",
      date: "March 28, 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=800&auto=format&fit=crop"
    },
    {
      category: "Industry",
      title: "Why Traditional Casinos are Losing to Web3 Platforms",
      excerpt: "An analysis of player retention metrics, deposit friction, and how blockchain technology is fundamentally disrupting the house edge.",
      date: "March 20, 2026",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?q=80&w=800&auto=format&fit=crop"
    },
    {
      category: "Community",
      title: "Announcing the $1M eChip Developer Hackathon",
      excerpt: "Build the next generation of provably fair games. Registration is now open for our massive global developer event with massive prizes.",
      date: "March 15, 2026",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32 overflow-hidden relative">
      
      {/* Ambient Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[#4DA3FF]/10 blur-[150px] rounded-[100%] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-[0.02] mix-blend-overlay pointer-events-none" />

      <div className="w-full max-w-[1280px] mx-auto px-6 relative z-10 flex flex-col">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6">
            The eChip <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">Journal</span>
          </h1>
          <p className="text-lg md:text-xl text-[#88A0BF] max-w-[600px] font-light">
            Insights, updates, and deep dives into the future of decentralized casino gaming and web3 finance.
          </p>
        </div>

        {/* Featured Post (Replaces broken images with beautiful gradient artwork) */}
        <div className="w-full mb-20 animate-in slide-in-from-bottom-12 duration-1000 fade-in delay-100">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4DA3FF] animate-pulse" />
            Featured Story
          </h2>
          
          <Link to="#" className="group flex flex-col lg:flex-row bg-[#131D2F]/80 border border-[rgba(255,255,255,0.08)] backdrop-blur-xl rounded-[32px] overflow-hidden hover:border-[#4DA3FF]/40 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(77,163,255,0.1)]">
            
            {/* Image */}
            <div className="lg:w-1/2 h-[300px] lg:h-auto relative overflow-hidden bg-[#0A101C]">
              <img 
                src={featuredPost.image} 
                alt={featuredPost.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#131D2F]/90 hidden lg:block" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#131D2F]/90 lg:hidden" />
            </div>

            {/* Content */}
            <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded-full bg-[#4DA3FF]/10 text-[#4DA3FF] text-xs font-bold uppercase tracking-wider border border-[#4DA3FF]/20">
                  {featuredPost.category}
                </span>
                <div className="flex items-center gap-1.5 text-[#88A0BF] text-sm">
                  <Clock className="w-4 h-4" />
                  {featuredPost.readTime}
                </div>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-[#4DA3FF] transition-colors duration-300 leading-tight">
                {featuredPost.title}
              </h3>
              
              <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
                {featuredPost.excerpt}
              </p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-[rgba(255,255,255,0.05)]">
                <div className="flex items-center gap-2 text-[#88A0BF] text-sm font-medium">
                  <Calendar className="w-4 h-4" />
                  {featuredPost.date}
                </div>
                <div className="flex items-center gap-2 text-[#4DA3FF] font-bold text-sm uppercase tracking-wide group-hover:translate-x-2 transition-transform duration-300">
                  Read Article <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Posts Grid */}
        <div className="w-full flex flex-col gap-6 animate-in slide-in-from-bottom-12 duration-1000 fade-in delay-200">
          <div className="flex items-center justify-between mb-2 border-b border-[rgba(255,255,255,0.05)] pb-4">
            <h2 className="text-xl font-bold text-white">Latest Articles</h2>
            <button className="text-sm font-medium text-[#88A0BF] hover:text-[#4DA3FF] transition-colors flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post, index) => (
              <Link key={index} to="#" className="group flex flex-col bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] rounded-[24px] overflow-hidden hover:bg-[#131D2F] hover:border-[#A581DF]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(165,129,223,0.1)]">
                
                {/* Image Header */}
                <div className="w-full h-[200px] relative overflow-hidden bg-[#0A101C]">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131D2F] via-[#131D2F]/50 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider border border-white/10 shadow-lg">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#A581DF] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-[#88A0BF] text-sm mb-6 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-[rgba(255,255,255,0.05)]">
                    <span className="text-[#88A0BF] text-xs font-medium">
                      {post.date}
                    </span>
                    <span className="text-xs font-medium text-[#88A0BF] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="w-full mt-24 p-12 rounded-[32px] bg-gradient-to-br from-[#4DA3FF]/10 to-[#A581DF]/10 border border-[rgba(255,255,255,0.08)] flex flex-col items-center text-center relative overflow-hidden isolate animate-in slide-in-from-bottom-8 duration-1000 fade-in delay-300">
          <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-[0.05] mix-blend-overlay pointer-events-none" />
          
          <h3 className="text-3xl font-bold text-white mb-4">Never miss an update</h3>
          <p className="text-[#88A0BF] max-w-[500px] mb-8">
            Get the latest eChip news, protocol updates, and industry insights delivered directly to your inbox.
          </p>
          
          <form className="w-full max-w-[480px] relative flex items-center">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="w-full h-14 bg-[#0E1625] border border-[rgba(255,255,255,0.1)] rounded-2xl pl-6 pr-36 text-white placeholder:text-[#88A0BF]/50 outline-none focus:border-[#4DA3FF]/50 focus:ring-1 focus:ring-[#4DA3FF]/50 transition-all shadow-inner"
            />
            <button 
              type="button"
              className="absolute right-1.5 h-11 px-6 rounded-xl bg-gradient-to-r from-[#4DA3FF] to-[#A581DF] text-white font-bold text-sm hover:opacity-90 transition-opacity"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
