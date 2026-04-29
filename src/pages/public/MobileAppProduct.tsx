import { Smartphone, BellRing, ScanFace } from "lucide-react";

export default function MobileAppProduct() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 mb-32 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#131D2F] border border-[rgba(255,255,255,0.05)] text-[#A581DF] text-sm font-bold tracking-wide uppercase mb-6 shadow-xl">
              <Smartphone className="w-4 h-4" /> iOS & Android
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
              Gaming on <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A581DF] to-[#4DA3FF]">the go</span>
            </h1>
            <p className="text-xl text-[#88A0BF] mb-10 leading-relaxed font-light max-w-[600px] mx-auto lg:mx-0">
              Download the native eChip Mobile App. Experience biometric security, instant push notifications for winning bets, and a built-in secure enclave wallet.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="px-8 py-4 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                Download for iOS
              </button>
              <button className="px-8 py-4 rounded-xl bg-[#131D2F] border border-[rgba(255,255,255,0.1)] text-white font-bold hover:bg-[#1a263c] transition-colors flex items-center justify-center gap-2">
                Download for Android
              </button>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-[400px] mx-auto relative flex justify-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[120%] bg-[#A581DF]/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="relative z-10 w-[300px] h-[600px] rounded-[40px] border-[8px] border-black shadow-[0_0_80px_rgba(165,129,223,0.3)] bg-[#0A101C] overflow-hidden flex items-center justify-center">
              <img src="https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=600&auto=format&fit=crop" alt="Mobile App Interface" className="w-full h-full object-cover opacity-70" />
              {/* Fake UI Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A101C] via-transparent to-transparent flex flex-col justify-end p-6">
                 <div className="w-full p-4 rounded-2xl bg-[#131D2F]/80 backdrop-blur-md border border-[rgba(255,255,255,0.1)]">
                   <div className="text-xs text-[#10B981] font-bold mb-1">Bet Won!</div>
                   <div className="text-white font-bold text-lg">+4.2 ETH</div>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-32">
          
          <div className="p-10 md:p-12 rounded-[40px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] animate-in slide-in-from-left-12 duration-700 fade-in">
            <div className="w-16 h-16 rounded-2xl bg-[#10B981]/10 flex items-center justify-center mb-8">
              <ScanFace className="w-8 h-8 text-[#10B981]" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">Biometric Security</h3>
            <p className="text-[#88A0BF] text-lg leading-relaxed mb-6">
              Sign transactions directly with FaceID or Android Biometrics. The app uses your device's Secure Enclave to generate and store your private keys, meaning nobody else can ever access your funds.
            </p>
          </div>

          <div className="p-10 md:p-12 rounded-[40px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] animate-in slide-in-from-right-12 duration-700 fade-in">
            <div className="w-16 h-16 rounded-2xl bg-[#4DA3FF]/10 flex items-center justify-center mb-8">
              <BellRing className="w-8 h-8 text-[#4DA3FF]" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">Real-Time Alerts</h3>
            <p className="text-[#88A0BF] text-lg leading-relaxed mb-6">
              Get instant push notifications the moment your parlay hits or your blockchain deposit clears. Never miss critical updates on your active sports bets or ongoing tournament standings.
            </p>
          </div>

        </div>

        {/* One-Tap Fiat Onramp */}
        <div className="w-full mb-32 rounded-[40px] bg-gradient-to-r from-[#131D2F] to-[#0A101C] border border-[#A581DF]/20 p-10 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#A581DF]/10 blur-[80px] rounded-full pointer-events-none" />
          <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
            <div className="flex-1 w-full max-w-[400px]">
              <div className="w-[280px] h-[580px] rounded-[40px] border-[6px] border-[#131D2F] bg-black shadow-2xl mx-auto relative overflow-hidden flex flex-col">
                <div className="h-24 bg-[#131D2F] flex flex-col items-center justify-center border-b border-[rgba(255,255,255,0.05)]">
                   <div className="text-[#88A0BF] text-xs">Buy USDC</div>
                   <div className="text-white text-3xl font-bold">$500.00</div>
                </div>
                <div className="flex-1 p-6 flex flex-col gap-4">
                  <div className="p-4 rounded-2xl bg-white text-black font-bold flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-200">
                    Buy with Apple Pay
                  </div>
                  <div className="p-4 rounded-2xl bg-[#131D2F] text-white font-bold flex items-center justify-center gap-2 border border-[rgba(255,255,255,0.05)]">
                    Debit / Credit Card
                  </div>
                  <div className="mt-auto text-center text-xs text-[#88A0BF]">Powered by MoonPay</div>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Zero to Crypto in 5 Seconds.</h2>
              <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
                Forget complicated crypto exchanges. The eChip Mobile App features a native fiat on-ramp. Use Apple Pay, Google Pay, or a credit card to deposit USDC directly into your gaming wallet instantly.
              </p>
              <ul className="space-y-4">
                {[
                  'No KYC required for purchases under $1,000',
                  'Instant settlement directly to your L2 wallet',
                  'Zero spread fees on your first deposit'
                ].map((perk, i) => (
                  <li key={i} className="flex items-center gap-3 text-white">
                    <div className="w-6 h-6 rounded-full bg-[#A581DF]/20 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#A581DF]" />
                    </div>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Augmented Reality Teaser */}
        <div className="w-full mb-16 relative">
          <div className="absolute inset-0 bg-[#0A101C] rounded-[40px] border border-[#4DA3FF]/20 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1617802690992-15d93263d3a9?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover opacity-30 mix-blend-luminosity" alt="AR Gaming" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A101C] via-[#0A101C]/60 to-transparent" />
          </div>
          
          <div className="relative z-10 p-12 md:p-20 flex flex-col items-center text-center">
            <div className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-md">
              Experimental Features
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
              Augmented <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-white">Reality Casino</span>
            </h2>
            <p className="text-[#88A0BF] text-lg max-w-[700px] mb-12">
              We are pushing the boundaries of mobile gaming. Coming in v3.0, point your iPhone camera at any flat surface to spawn a live, fully-interactive 3D Roulette or Craps table in your living room.
            </p>
            <div className="p-1 rounded-full bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">
              <button className="px-8 py-4 rounded-full bg-[#0A101C] text-white font-bold hover:bg-transparent transition-all">
                Join Mobile Beta Program
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
