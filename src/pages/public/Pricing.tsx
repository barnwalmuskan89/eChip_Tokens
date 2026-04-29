import { Check, X, HelpCircle, ArrowRight, Zap, Shield, Globe } from "lucide-react";
import { Link } from "react-router-dom";

export default function Pricing() {
  const faqs = [
    {
      q: "How does the transaction fee work?",
      a: "The transaction fee is automatically deducted from the settlement amount on-chain before it reaches your merchant wallet. There are no hidden monthly invoices."
    },
    {
      q: "Can I upgrade from Starter to Pro anytime?",
      a: "Yes! You can upgrade instantly from your dashboard. Your API limits and webhook access will automatically be unlocked upon upgrading."
    },
    {
      q: "Do you support custom smart contracts?",
      a: "Our Enterprise plan includes full support for integrating with your custom ERC-20, ERC-721, or proprietary betting logic smart contracts."
    },
    {
      q: "Are there any setup fees?",
      a: "No, there are absolutely no setup fees for the Starter or Pro plans. Enterprise plans may involve a one-time integration consulting fee."
    },
    {
      q: "How fast is the settlement?",
      a: "Settlement speed depends on the blockchain network used, but our layer-2 infrastructure ensures 99% of transactions are finalized in under 3 seconds."
    },
    {
      q: "Do you provide API documentation?",
      a: "Yes, we provide comprehensive, interactive API documentation along with SDKs for React, Node.js, Python, and Go."
    }
  ];

  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32 overflow-hidden relative">
      
      {/* Background Effects */}
      <div className="absolute top-[10%] right-[-10%] w-[600px] h-[600px] bg-[#A581DF] opacity-10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[600px] h-[600px] bg-[#4DA3FF] opacity-10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-[0.02] mix-blend-overlay pointer-events-none" />

      <div className="w-full max-w-[1280px] mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-[800px] gap-6 mb-20 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <div className="px-4 py-1.5 bg-[#4DA3FF]/10 border border-[#4DA3FF]/20 rounded-full mb-2">
            <span className="text-[#4DA3FF] text-sm font-bold tracking-wide uppercase">Plans for everyone</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
            Simple, transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">pricing</span>
          </h1>
          <p className="text-lg md:text-xl text-[#88A0BF] max-w-[600px] font-light">
            No hidden fees. No surprise charges. Choose the perfect plan to integrate eChip payments into your platform.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-32">
          
          {/* Starter Plan */}
          <div className="flex flex-col p-10 rounded-[32px] bg-[#131D2F]/80 border border-[rgba(255,255,255,0.05)] backdrop-blur-xl animate-in slide-in-from-bottom-12 duration-700 fade-in delay-100 hover:border-[#4DA3FF]/40 transition-all hover:shadow-[0_10px_40px_rgba(77,163,255,0.05)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#4DA3FF]/5 blur-[50px] rounded-full group-hover:bg-[#4DA3FF]/10 transition-colors" />
            <h3 className="text-3xl font-bold text-white mb-2">Starter</h3>
            <p className="text-[#88A0BF] text-sm mb-8 leading-relaxed">Perfect for small projects and hackathon teams just getting started.</p>
            <div className="flex items-end gap-1 mb-8">
              <span className="text-5xl font-extrabold text-white">1.5%</span>
              <span className="text-[#88A0BF] mb-2 font-medium">/ tx</span>
            </div>
            <button className="w-full py-4 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] text-white font-bold hover:bg-[rgba(255,255,255,0.08)] transition-colors mb-10">
              Get Started
            </button>
            <div className="flex flex-col gap-5 mt-auto">
              {[
                "Standard API Access",
                "Community Discord Support",
                "Up to 1,000 TXs per month",
                "Basic Analytics Dashboard"
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#4DA3FF]/10 flex items-center justify-center border border-[#4DA3FF]/20">
                    <Check className="w-3.5 h-3.5 text-[#4DA3FF]" />
                  </div>
                  <span className="text-[15px] font-medium text-[#EBF3FF]">{feat}</span>
                </div>
              ))}
              <div className="flex items-center gap-4 opacity-40 grayscale">
                <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                  <X className="w-3.5 h-3.5 text-white/50" />
                </div>
                <span className="text-[15px] font-medium text-[#88A0BF]">Dedicated Account Manager</span>
              </div>
            </div>
          </div>

          {/* Pro Plan */}
          <div className="relative flex flex-col p-10 rounded-[32px] bg-[#131D2F] border-2 border-[#4DA3FF] animate-in slide-in-from-bottom-12 duration-700 fade-in delay-200 transform md:-translate-y-6 shadow-[0_20px_80px_rgba(77,163,255,0.15)] overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#4DA3FF]/20 to-[#A581DF]/20 blur-[60px] rounded-full group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute top-0 left-[50%] translate-x-[-50%] px-6 py-1.5 bg-gradient-to-r from-[#4DA3FF] to-[#A581DF] rounded-b-xl text-white text-[12px] font-bold tracking-wider uppercase shadow-lg">
              Most Popular
            </div>
            <h3 className="text-3xl font-bold text-white mb-2 mt-4">Pro</h3>
            <p className="text-[#88A0BF] text-sm mb-8 leading-relaxed">For scaling web3 platforms and casinos that need higher volume.</p>
            <div className="flex items-end gap-1 mb-8">
              <span className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">0.8%</span>
              <span className="text-[#88A0BF] mb-2 font-medium">/ tx</span>
            </div>
            <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#4DA3FF] to-[#A581DF] text-white font-bold hover:shadow-[0_0_30px_rgba(77,163,255,0.4)] transition-all duration-300 mb-10 relative isolate overflow-hidden group/btn">
              <span className="relative z-10">Upgrade to Pro</span>
              <div className="absolute inset-0 z-0 bg-[linear-gradient(90deg,rgba(255,255,255,0)_30%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0)_70%)] translate-x-[-100%] group-hover/btn:animate-[shimmer_1.5s_infinite]" />
            </button>
            <div className="flex flex-col gap-5 mt-auto relative z-10">
              {[
                "Advanced API & Webhooks",
                "Priority Email Support",
                "Unlimited Transactions",
                "Advanced Analytics & Export",
                "Custom Checkout Branding"
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#4DA3FF] to-[#A581DF] flex items-center justify-center shadow-md">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-[15px] font-medium text-white">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Enterprise Plan */}
          <div className="flex flex-col p-10 rounded-[32px] bg-[#131D2F]/80 border border-[rgba(255,255,255,0.05)] backdrop-blur-xl animate-in slide-in-from-bottom-12 duration-700 fade-in delay-300 hover:border-[#A581DF]/40 transition-all hover:shadow-[0_10px_40px_rgba(165,129,223,0.05)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#A581DF]/5 blur-[50px] rounded-full group-hover:bg-[#A581DF]/10 transition-colors" />
            <h3 className="text-3xl font-bold text-white mb-2">Enterprise</h3>
            <p className="text-[#88A0BF] text-sm mb-8 leading-relaxed">Custom infrastructure pricing for massive scale and compliance.</p>
            <div className="flex items-end gap-1 mb-8">
              <span className="text-5xl font-extrabold text-white">Custom</span>
            </div>
            <button className="w-full py-4 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] text-white font-bold hover:bg-[rgba(255,255,255,0.08)] transition-colors mb-10">
              Contact Sales
            </button>
            <div className="flex flex-col gap-5 mt-auto">
              {[
                "SLA Guarantee (99.99%)",
                "Dedicated Account Manager",
                "24/7 Phone Support",
                "Custom Smart Contract Logic",
                "On-Premise Deployment Options"
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#A581DF]/10 flex items-center justify-center border border-[#A581DF]/20">
                    <Check className="w-3.5 h-3.5 text-[#A581DF]" />
                  </div>
                  <span className="text-[15px] font-medium text-[#EBF3FF]">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Core Features Overview */}
        <div className="w-full mb-32 flex flex-col items-center">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Included in all plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)]">
              <div className="w-14 h-14 rounded-2xl bg-[#4DA3FF]/10 flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-[#4DA3FF]" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Lightning Fast API</h4>
              <p className="text-[#88A0BF] text-sm">Experience sub-second settlement times across all supported blockchain networks natively.</p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)]">
              <div className="w-14 h-14 rounded-2xl bg-[#A581DF]/10 flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-[#A581DF]" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Bank-grade Security</h4>
              <p className="text-[#88A0BF] text-sm">Fully audited smart contracts by CertiK with automatic threat monitoring algorithms.</p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)]">
              <div className="w-14 h-14 rounded-2xl bg-[#10B981]/10 flex items-center justify-center mb-6">
                <Globe className="w-7 h-7 text-[#10B981]" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Global Compliance</h4>
              <p className="text-[#88A0BF] text-sm">Built-in KYC/AML tools to ensure your platform remains compliant in all jurisdictions.</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="w-full max-w-[900px] mb-32 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="w-6 h-6 text-[#4DA3FF]" />
            <h2 className="text-3xl font-bold text-white text-center">Frequently Asked Questions</h2>
          </div>
          <p className="text-[#88A0BF] mb-12 text-center max-w-[500px]">Everything you need to know about the product and billing. Can't find the answer? Reach out to support.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {faqs.map((faq, i) => (
              <div key={i} className="p-8 rounded-3xl bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] hover:bg-[#131D2F] hover:border-[#4DA3FF]/30 transition-all duration-300">
                <h4 className="text-[17px] font-bold text-white mb-3 leading-snug">{faq.q}</h4>
                <p className="text-[#88A0BF] text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="w-full max-w-[1000px] p-12 md:p-16 rounded-[40px] bg-gradient-to-br from-[#131D2F] to-[#0E1625] border border-[rgba(255,255,255,0.08)] flex flex-col md:flex-row items-center justify-between text-center md:text-left relative overflow-hidden isolate shadow-2xl">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#4DA3FF]/20 to-transparent blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gradient-to-tr from-[#A581DF]/20 to-transparent blur-[100px] pointer-events-none" />
          
          <div className="flex flex-col max-w-[500px] mb-8 md:mb-0 relative z-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Ready to revolutionize your payments?</h2>
            <p className="text-[#88A0BF] text-lg">Join thousands of developers building the next generation of web3 applications with eChip.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full md:w-auto">
            <Link to="/register" className="px-8 py-4 rounded-2xl bg-white text-[#0E1625] font-bold text-[15px] hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
              Create Free Account <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="px-8 py-4 rounded-2xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white font-bold text-[15px] hover:bg-[rgba(255,255,255,0.1)] transition-colors flex items-center justify-center">
              Talk to Sales
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
