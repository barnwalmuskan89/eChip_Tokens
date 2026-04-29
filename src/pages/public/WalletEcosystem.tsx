import { Wallet, Shield, ArrowRight, RefreshCcw, LayoutDashboard, Fingerprint, Settings2 } from "lucide-react";

export default function WalletEcosystem() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* Hero */}
        <div className="text-center mb-24 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#131D2F] border border-[rgba(255,255,255,0.05)] text-[#10B981] text-sm font-bold tracking-wide uppercase mb-6 shadow-xl">
            <Wallet className="w-4 h-4" /> Non-Custodial
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            The eChip <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-[#4DA3FF]">Smart Wallet</span>
          </h1>
          <p className="text-xl text-[#88A0BF] mb-10 max-w-[700px] mx-auto">
            A frictionless entry point to Web3. Social login, zero seed phrases, gasless transactions, and bank-grade MPC security.
          </p>
        </div>

        {/* Social Login Visualizer */}
        <div className="w-full mb-32 flex flex-col lg:flex-row items-center justify-center gap-12 relative">
          <div className="w-full max-w-[400px] bg-[#0A101C] rounded-[40px] border border-[rgba(255,255,255,0.05)] shadow-2xl p-8 relative overflow-hidden z-10">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#4DA3FF]/10 blur-[50px] rounded-full pointer-events-none" />
            <h3 className="text-2xl font-bold text-white mb-2 text-center">Create Account</h3>
            <p className="text-[#88A0BF] text-center text-sm mb-8">No seed phrase required.</p>
            
            <div className="space-y-4 mb-8">
              <button className="w-full p-4 rounded-xl bg-white text-black font-bold flex items-center justify-center gap-3 hover:bg-gray-200 transition-colors">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" className="w-5 h-5" alt="Google" /> Continue with Google
              </button>
              <button className="w-full p-4 rounded-xl bg-[#131D2F] text-white font-bold flex items-center justify-center gap-3 hover:bg-[#1a263c] transition-colors border border-[rgba(255,255,255,0.05)]">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" className="w-5 h-5 invert" alt="Apple" /> Continue with Apple
              </button>
            </div>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px bg-[rgba(255,255,255,0.1)] flex-1" />
              <div className="text-xs text-[#88A0BF] uppercase tracking-wider">or Connect</div>
              <div className="h-px bg-[rgba(255,255,255,0.1)] flex-1" />
            </div>

            <button className="w-full p-4 rounded-xl bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold flex items-center justify-center gap-3 shadow-lg">
              MetaMask
            </button>
          </div>

          <div className="max-w-[500px] lg:pl-12">
            <h2 className="text-4xl font-bold text-white mb-6">Account Abstraction (ERC-4337)</h2>
            <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
              We leverage the latest in Ethereum standards to provide a Web2-like login experience. Your account is a smart contract, allowing us to sponsor your gas fees and offer social recovery if you lose your device.
            </p>
            <ul className="space-y-5">
              {[
                { icon: <Shield className="w-5 h-5 text-[#10B981]" />, text: "Social Recovery & Guardians" },
                { icon: <Fingerprint className="w-5 h-5 text-[#4DA3FF]" />, text: "Passkey & Biometric Signatures" },
                { icon: <RefreshCcw className="w-5 h-5 text-[#A581DF]" />, text: "Automated Gas Sponsorship" }
              ].map((li, i) => (
                 <li key={i} className="flex items-center gap-4 text-white font-medium">
                   <div className="p-2 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.05)]">
                     {li.icon}
                   </div>
                   {li.text}
                 </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Built-In DEX Aggregator */}
        <div className="w-full mb-32 rounded-[40px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] p-12 flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden">
          <div className="flex-1 w-full relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Built-in DEX Aggregator</h2>
            <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
              Swap any token directly inside the eChip Wallet. Our router aggregates liquidity across Uniswap, 1inch, and SushiSwap to guarantee the lowest slippage and best price execution.
            </p>
            <button className="px-8 py-4 rounded-xl bg-white text-black font-bold flex items-center gap-2 hover:bg-gray-200 transition-colors">
               Swap Tokens Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 w-full max-w-[400px] z-10">
             <div className="w-full bg-[#0A101C] border border-[rgba(255,255,255,0.05)] rounded-3xl p-6 shadow-2xl">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-white font-bold">Swap</h3>
                 <Settings2 className="w-5 h-5 text-[#88A0BF]" />
               </div>
               <div className="p-4 rounded-2xl bg-[#131D2F] border border-[rgba(255,255,255,0.02)] mb-2 relative">
                 <div className="text-xs text-[#88A0BF] mb-2">You Pay</div>
                 <div className="flex justify-between items-center">
                   <div className="text-3xl font-bold text-white">1,000</div>
                   <div className="px-3 py-1.5 rounded-full bg-white/10 text-white font-bold flex items-center gap-2">
                     <div className="w-4 h-4 rounded-full bg-[#2775CA]" /> USDC
                   </div>
                 </div>
               </div>
               <div className="absolute left-1/2 -translate-x-1/2 -mt-4 w-8 h-8 rounded-full bg-[#0A101C] border border-[rgba(255,255,255,0.05)] flex items-center justify-center z-10">
                 <ArrowRight className="w-4 h-4 text-white rotate-90" />
               </div>
               <div className="p-4 rounded-2xl bg-[#131D2F] border border-[rgba(255,255,255,0.02)] mb-6">
                 <div className="text-xs text-[#88A0BF] mb-2">You Receive</div>
                 <div className="flex justify-between items-center">
                   <div className="text-3xl font-bold text-white">0.32</div>
                   <div className="px-3 py-1.5 rounded-full bg-white/10 text-white font-bold flex items-center gap-2">
                     <div className="w-4 h-4 rounded-full bg-[#627EEA]" /> ETH
                   </div>
                 </div>
               </div>
               <button className="w-full py-4 rounded-xl bg-[#4DA3FF] text-white font-bold text-lg hover:bg-[#3b8deb] transition-colors">
                 Confirm Swap
               </button>
             </div>
          </div>
        </div>

        {/* Seamless Network Bridging */}
        <div className="text-center">
           <LayoutDashboard className="w-16 h-16 text-[#A581DF] mx-auto mb-6" />
           <h2 className="text-4xl font-bold text-white mb-6">Seamless Network Bridging</h2>
           <p className="text-[#88A0BF] text-lg max-w-[800px] mx-auto">
             Don't worry about RPC endpoints or manual network switching. The eChip wallet automatically routes assets across Ethereum, Arbitrum, Optimism, and Base instantly under the hood.
           </p>
        </div>

        {/* Hardware Wallet Integration */}
        <div className="w-full mt-32 mb-32 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 w-full max-w-[400px] relative">
             {/* Fake USB Cable / Connection line */}
             <div className="absolute top-1/2 left-[80%] w-full h-1 bg-gradient-to-r from-[#10B981] to-transparent z-0 animate-pulse" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#10B981]/10 blur-[80px] rounded-full pointer-events-none" />
             <img src="https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=800&auto=format&fit=crop" className="w-full aspect-square object-cover rounded-[40px] border border-[#10B981]/30 relative z-10 shadow-[0_0_50px_rgba(16,185,129,0.2)]" alt="Hardware Wallet" />
          </div>
          <div className="flex-1 w-full">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Cold Storage Support</h2>
            <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
              Don't want to use our Smart Wallet? No problem. Connect your Ledger or Trezor device directly to the eChip platform via WebUSB for the ultimate cold-storage security. Your keys never leave your physical device.
            </p>
            <div className="flex gap-4">
               <div className="px-6 py-3 rounded-xl bg-[#131D2F] border border-[rgba(255,255,255,0.05)] text-white font-bold flex items-center gap-2">Ledger Ready</div>
               <div className="px-6 py-3 rounded-xl bg-[#131D2F] border border-[rgba(255,255,255,0.05)] text-white font-bold flex items-center gap-2">Trezor Ready</div>
            </div>
          </div>
        </div>

        {/* NFT & Collectibles Gallery */}
        <div className="w-full mb-16 rounded-[40px] bg-gradient-to-r from-[#131D2F] to-[#0A101C] border border-[#A581DF]/20 p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#A581DF]/20 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="text-center mb-12 relative z-10">
            <h2 className="text-4xl font-bold text-white mb-4">Your Digital Identity</h2>
            <p className="text-[#88A0BF] text-lg max-w-[600px] mx-auto">
              The eChip wallet natively renders your NFTs. Equip your favorite PFP as your casino avatar, or display your hard-earned VIP Badge NFTs.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
             {[
               { img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop", title: "Genesis Avatar", rarity: "Legendary" },
               { img: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=400&auto=format&fit=crop", title: "High Roller Badge", rarity: "Epic" },
               { img: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?q=80&w=400&auto=format&fit=crop", title: "VIP Black Card", rarity: "Mythic" },
               { img: "https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?q=80&w=400&auto=format&fit=crop", title: "Early Adopter", rarity: "Rare" },
             ].map((nft, i) => (
               <div key={i} className="rounded-2xl bg-[#0A101C] border border-[rgba(255,255,255,0.05)] overflow-hidden group hover:border-[#A581DF]/50 transition-colors">
                 <div className="aspect-square overflow-hidden relative">
                   <img src={nft.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={nft.title} />
                   <div className="absolute top-2 right-2 px-2 py-1 rounded bg-black/60 backdrop-blur-md text-[10px] font-bold text-[#A581DF] uppercase">
                     {nft.rarity}
                   </div>
                 </div>
                 <div className="p-4">
                   <div className="text-white font-bold truncate">{nft.title}</div>
                   <div className="text-xs text-[#88A0BF]">eChip Collection</div>
                 </div>
               </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
}
