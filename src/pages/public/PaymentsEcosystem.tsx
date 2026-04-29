import { CreditCard, Landmark, Repeat, Globe2, ShieldAlert } from "lucide-react";

export default function PaymentsEcosystem() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* Hero Section */}
        <div className="flex flex-col items-center text-center max-w-[900px] mx-auto mb-32 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <div className="w-20 h-20 rounded-[24px] bg-[#131D2F] border border-[rgba(255,255,255,0.05)] flex items-center justify-center mb-8 shadow-2xl">
            <Repeat className="w-10 h-10 text-[#4DA3FF]" />
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            Frictionless <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">Capital Flow</span>
          </h1>
          <p className="text-xl text-[#88A0BF] mb-10 leading-relaxed font-light">
            The eChip Payments layer bridges the gap between traditional finance and decentralized applications. Global fiat on-ramps and instantaneous crypto off-ramps directly to your bank.
          </p>
        </div>

        {/* Unified Payment Visual */}
        <div className="w-full aspect-video md:aspect-[21/9] rounded-[40px] bg-[#0A101C] border border-[#4DA3FF]/20 relative overflow-hidden flex items-center justify-center mb-32 p-4 md:p-8">
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-screen" />
           <div className="absolute inset-0 bg-[#0E1625]/60 backdrop-blur-sm" />
           
           <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-8 max-w-[800px]">
             
             {/* Left: Traditional Finance */}
             <div className="flex-1 w-full bg-[#131D2F] rounded-3xl border border-[rgba(255,255,255,0.1)] p-6 shadow-2xl flex flex-col items-center">
               <Landmark className="w-12 h-12 text-[#88A0BF] mb-4" />
               <h3 className="text-white font-bold mb-4">Traditional Finance</h3>
               <div className="flex flex-wrap justify-center gap-2">
                 <div className="px-3 py-1 rounded bg-white text-black font-bold text-xs">Visa</div>
                 <div className="px-3 py-1 rounded bg-white text-black font-bold text-xs">Mastercard</div>
                 <div className="px-3 py-1 rounded bg-white text-black font-bold text-xs">Apple Pay</div>
                 <div className="px-3 py-1 rounded bg-white text-black font-bold text-xs">SEPA/IBAN</div>
               </div>
             </div>

             {/* Center: The Bridge */}
             <div className="shrink-0 flex flex-col items-center">
                <div className="text-xs text-[#4DA3FF] font-bold uppercase tracking-widest mb-2">eChip Router</div>
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#4DA3FF] to-[#A581DF] flex items-center justify-center shadow-[0_0_30px_rgba(77,163,255,0.4)] animate-pulse">
                  <Repeat className="w-8 h-8 text-white" />
                </div>
             </div>

             {/* Right: Web3 */}
             <div className="flex-1 w-full bg-[#131D2F] rounded-3xl border border-[rgba(255,255,255,0.1)] p-6 shadow-2xl flex flex-col items-center">
               <Globe2 className="w-12 h-12 text-[#A581DF] mb-4" />
               <h3 className="text-white font-bold mb-4">Web3 Ecosystem</h3>
               <div className="flex flex-wrap justify-center gap-2">
                 <div className="px-3 py-1 rounded bg-[#2775CA]/20 text-[#2775CA] border border-[#2775CA]/30 font-bold text-xs">USDC</div>
                 <div className="px-3 py-1 rounded bg-[#627EEA]/20 text-[#627EEA] border border-[#627EEA]/30 font-bold text-xs">ETH</div>
                 <div className="px-3 py-1 rounded bg-[#F3BA2F]/20 text-[#F3BA2F] border border-[#F3BA2F]/30 font-bold text-xs">BNB</div>
                 <div className="px-3 py-1 rounded bg-[#000000] text-white border border-white/20 font-bold text-xs">SOL</div>
               </div>
             </div>

           </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          <div className="p-10 rounded-[40px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] hover:bg-[#131D2F] transition-colors">
            <CreditCard className="w-12 h-12 text-[#10B981] mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Code-Free Checkout</h2>
            <p className="text-[#88A0BF] text-lg leading-relaxed mb-6">
              Merchants can integrate our drop-in payment widget in under 10 minutes. Accept crypto and credit cards simultaneously without ever touching a line of backend routing code.
            </p>
            <div className="p-4 rounded-xl bg-[#0A101C] border border-[rgba(255,255,255,0.05)] font-mono text-sm text-[#EBF3FF]">
               &lt;eChipCheckout<br/>
               &nbsp;&nbsp;merchantId="store_123"<br/>
               &nbsp;&nbsp;amount={"{50.00}"}<br/>
               &nbsp;&nbsp;currency="USD"<br/>
               /&gt;
            </div>
          </div>

          <div className="p-10 rounded-[40px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] hover:bg-[#131D2F] transition-colors">
            <ShieldAlert className="w-12 h-12 text-red-500 mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Sentinel AI Anti-Fraud</h2>
            <p className="text-[#88A0BF] text-lg leading-relaxed mb-6">
              Every fiat and crypto transaction is analyzed in real-time by Sentinel, our proprietary ML risk engine. Automatically block chargeback fraud and flag AML violations before they hit your ledger.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-white"><div className="w-2 h-2 rounded-full bg-red-500" /> Real-time IP velocity tracking</li>
              <li className="flex items-center gap-3 text-white"><div className="w-2 h-2 rounded-full bg-red-500" /> Wallet blacklisting (OFAC compliant)</li>
              <li className="flex items-center gap-3 text-white"><div className="w-2 h-2 rounded-full bg-red-500" /> 3D Secure 2.0 authentication</li>
            </ul>
          </div>
        </div>

        {/* API Playground Section */}
        <div className="w-full mb-32 rounded-[40px] bg-gradient-to-b from-[#131D2F] to-[#0A101C] border border-[#A581DF]/20 p-10 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#A581DF]/10 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
             <div className="flex-1">
               <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Developer API Playground</h2>
               <p className="text-[#88A0BF] text-lg mb-8 leading-relaxed">
                 Try it out before you write a single line of code. Execute a live test payout request using our sandbox environment and instantly see the JSON response from our routing engine.
               </p>
               <button className="px-8 py-4 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors">
                 Get Sandbox API Key
               </button>
             </div>
             
             <div className="flex-1 w-full bg-[#0A101C] rounded-3xl border border-[rgba(255,255,255,0.05)] shadow-2xl overflow-hidden font-mono text-sm">
                <div className="h-12 bg-[#131D2F] border-b border-[rgba(255,255,255,0.05)] flex items-center justify-between px-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[#10B981] font-bold">POST</span>
                    <span className="text-white/60">/v1/payouts</span>
                  </div>
                  <button className="px-3 py-1 rounded bg-[#A581DF] text-white text-xs font-bold hover:bg-[#8e6fc2]">Execute</button>
                </div>
                <div className="p-6">
                  <div className="text-[#88A0BF] mb-2">// Request Payload</div>
                  <pre className="text-green-400 mb-6">
{`{
  "amount": 500,
  "currency": "USD",
  "destination": "0x4A...9F21",
  "chain": "arbitrum"
}`}
                  </pre>
                  <div className="w-full h-px bg-[rgba(255,255,255,0.05)] mb-6" />
                  <div className="text-[#88A0BF] mb-2">// Response (200 OK)</div>
                  <pre className="text-[#4DA3FF]">
{`{
  "id": "po_9f8a7d6",
  "status": "processing",
  "tx_hash": null,
  "estimated_arrival": "2 mins"
}`}
                  </pre>
                </div>
             </div>
          </div>
        </div>

        {/* Global Fiat Coverage Map */}
        <div className="w-full mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Global Fiat Coverage</h2>
          <p className="text-[#88A0BF] text-lg max-w-[800px] mx-auto mb-16">
            We support localized payment rails in over 150 countries. Higher conversion rates mean more volume for your platform.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             {[
               { region: "North America", rails: "ACH, Wire, Apple Pay" },
               { region: "Europe", rails: "SEPA, iDEAL, Sofort" },
               { region: "Latin America", rails: "PIX, SPEI" },
               { region: "Asia Pacific", rails: "UPI, PayNow, AliPay" }
             ].map((loc, i) => (
               <div key={i} className="p-8 rounded-3xl bg-[#131D2F]/30 border border-[rgba(255,255,255,0.05)]">
                 <Globe2 className="w-8 h-8 text-[#4DA3FF] mx-auto mb-4" />
                 <h3 className="text-xl font-bold text-white mb-2">{loc.region}</h3>
                 <p className="text-sm text-[#88A0BF]">{loc.rails}</p>
               </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
}
