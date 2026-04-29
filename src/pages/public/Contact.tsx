import { Mail, MessageSquare, MapPin, Send, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] flex flex-col items-center pt-24 pb-32 overflow-hidden relative">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-[20%] w-[800px] h-[800px] bg-gradient-to-br from-[#4DA3FF]/10 to-transparent blur-[120px] rounded-full pointer-events-none animate-[pulse_8s_ease-in-out_infinite]" />
      <div className="absolute bottom-0 right-[10%] w-[600px] h-[600px] bg-gradient-to-tl from-[#A581DF]/10 to-transparent blur-[100px] rounded-full pointer-events-none animate-[pulse_10s_ease-in-out_infinite_reverse]" />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-[0.02] mix-blend-overlay pointer-events-none" />

      <div className="w-full max-w-[1280px] px-8 flex flex-col z-10">
        
        {/* Header Area */}
        <div className="flex flex-col items-center text-center max-w-[800px] mx-auto mb-20 animate-in slide-in-from-bottom-8 duration-1000 fade-in fill-mode-both">
          <div className="px-4 py-1.5 rounded-full bg-[rgba(77,163,255,0.05)] border border-[rgba(77,163,255,0.2)] text-[#4DA3FF] text-[13px] font-bold tracking-widest uppercase mb-8 shadow-[0_0_20px_rgba(77,163,255,0.1)]">
            Contact Us
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6 drop-shadow-lg">
            Let's shape the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">future</span>.
          </h1>
          <p className="text-lg md:text-xl text-[#88A0BF] max-w-[600px] font-light leading-relaxed">
            Ready to integrate next-gen gaming finance? Reach out to our specialists or drop by our London headquarters.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Info Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            <a href="mailto:hello@echip.io" className="group flex items-start gap-6 p-6 rounded-[24px] bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(77,163,255,0.02)] hover:border-[#4DA3FF]/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(77,163,255,0.1)] animate-in slide-in-from-left-8 duration-700 fade-in fill-mode-both delay-100">
              <div className="w-14 h-14 rounded-2xl bg-[rgba(77,163,255,0.1)] flex items-center justify-center shrink-0 border border-[rgba(77,163,255,0.2)] group-hover:scale-110 transition-transform duration-500">
                <Mail className="w-6 h-6 text-[#4DA3FF]" />
              </div>
              <div className="flex flex-col">
                <h4 className="text-white font-bold text-xl mb-1 group-hover:text-[#4DA3FF] transition-colors">Email Us</h4>
                <p className="text-[#88A0BF] text-sm leading-relaxed mb-3">For sales, integrations, and general inquiries.</p>
                <span className="text-[#4DA3FF] font-medium flex items-center gap-1">hello@echip.io <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /></span>
              </div>
            </a>

            <a href="#" className="group flex items-start gap-6 p-6 rounded-[24px] bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(165,129,223,0.02)] hover:border-[#A581DF]/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(165,129,223,0.1)] animate-in slide-in-from-left-8 duration-700 fade-in fill-mode-both delay-200">
              <div className="w-14 h-14 rounded-2xl bg-[rgba(165,129,223,0.1)] flex items-center justify-center shrink-0 border border-[rgba(165,129,223,0.2)] group-hover:scale-110 transition-transform duration-500">
                <MessageSquare className="w-6 h-6 text-[#A581DF]" />
              </div>
              <div className="flex flex-col">
                <h4 className="text-white font-bold text-xl mb-1 group-hover:text-[#A581DF] transition-colors">Developer Chat</h4>
                <p className="text-[#88A0BF] text-sm leading-relaxed mb-3">Join our Discord community for technical API support.</p>
                <span className="text-[#A581DF] font-medium flex items-center gap-1">discord.gg/echip <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /></span>
              </div>
            </a>

            <div className="group flex items-start gap-6 p-6 rounded-[24px] bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(34,197,94,0.02)] hover:border-[#22C55E]/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(34,197,94,0.1)] animate-in slide-in-from-left-8 duration-700 fade-in fill-mode-both delay-300">
              <div className="w-14 h-14 rounded-2xl bg-[rgba(34,197,94,0.1)] flex items-center justify-center shrink-0 border border-[rgba(34,197,94,0.2)] group-hover:scale-110 transition-transform duration-500">
                <MapPin className="w-6 h-6 text-[#22C55E]" />
              </div>
              <div className="flex flex-col w-full">
                <h4 className="text-white font-bold text-xl mb-1 group-hover:text-[#22C55E] transition-colors">Global HQ</h4>
                <p className="text-[#88A0BF] text-sm leading-relaxed mb-4">
                  eChip Tokens Ltd.<br />
                  Level 39, One Canada Square<br />
                  Canary Wharf, London, UK
                </p>
                
                {/* Clean, Visible Map */}
                <div className="w-full h-48 rounded-xl overflow-hidden relative border border-[rgba(34,197,94,0.2)] group-hover:border-[#22C55E]/50 transition-colors duration-500 shadow-inner">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.5463777085347!2d-0.0210214234032177!3d51.50318951101149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487602b9e6e838b9%3A0xc3f3458d929944be!2sOne%20Canada%20Square!5e0!3m2!1sen!2suk!4v1714207200000!5m2!1sen!2suk" 
                    className="w-full h-full border-0"
                    style={{ filter: 'invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%) grayscale(20%)' }}
                    allowFullScreen={false}
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  {/* Inner shadow to blend map edges softly into the dark card */}
                  <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_20px_rgba(14,22,37,0.8)] rounded-xl" />
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 animate-in slide-in-from-right-8 duration-1000 fade-in fill-mode-both delay-200">
            <div className="w-full p-8 md:p-10 rounded-[32px] bg-[#131D2F]/80 border border-[rgba(255,255,255,0.08)] backdrop-blur-2xl shadow-2xl relative overflow-hidden group/form">
              
              {/* Form background glow */}
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#4DA3FF]/20 blur-[100px] rounded-full pointer-events-none transition-opacity duration-1000 group-hover/form:opacity-100 opacity-50" />

              <h3 className="text-3xl font-extrabold text-white mb-2">Send a Message</h3>
              <p className="text-[#88A0BF] mb-10">We usually respond within 2-4 hours during business days.</p>
              
              <form className="flex flex-col gap-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2 group/input">
                    <label className="text-[13px] font-bold tracking-wide uppercase text-[#88A0BF] group-focus-within/input:text-[#4DA3FF] transition-colors">Your Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.05)] rounded-2xl px-5 py-4 text-white placeholder:text-[#88A0BF]/30 outline-none focus:bg-[#1A253A] focus:border-[#4DA3FF]/50 focus:ring-1 focus:ring-[#4DA3FF]/50 transition-all duration-300"
                    />
                  </div>
                  <div className="flex flex-col gap-2 group/input">
                    <label className="text-[13px] font-bold tracking-wide uppercase text-[#88A0BF] group-focus-within/input:text-[#4DA3FF] transition-colors">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.05)] rounded-2xl px-5 py-4 text-white placeholder:text-[#88A0BF]/30 outline-none focus:bg-[#1A253A] focus:border-[#4DA3FF]/50 focus:ring-1 focus:ring-[#4DA3FF]/50 transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2 group/input">
                  <label className="text-[13px] font-bold tracking-wide uppercase text-[#88A0BF] group-focus-within/input:text-[#4DA3FF] transition-colors">Subject</label>
                  <div className="relative">
                    <select className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.05)] rounded-2xl px-5 py-4 text-white outline-none focus:bg-[#1A253A] focus:border-[#4DA3FF]/50 focus:ring-1 focus:ring-[#4DA3FF]/50 transition-all duration-300 appearance-none cursor-pointer">
                      <option value="sales" className="bg-[#131D2F]">Sales & Integration</option>
                      <option value="support" className="bg-[#131D2F]">Technical Support</option>
                      <option value="partnership" className="bg-[#131D2F]">Partnership Inquiry</option>
                      <option value="other" className="bg-[#131D2F]">Other</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#88A0BF]">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.5 1.75L6 6.25L10.5 1.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 group/input">
                  <label className="text-[13px] font-bold tracking-wide uppercase text-[#88A0BF] group-focus-within/input:text-[#4DA3FF] transition-colors">Message</label>
                  <textarea 
                    rows={5}
                    placeholder="How can we help you accelerate your platform?" 
                    className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.05)] rounded-2xl px-5 py-4 text-white placeholder:text-[#88A0BF]/30 outline-none focus:bg-[#1A253A] focus:border-[#4DA3FF]/50 focus:ring-1 focus:ring-[#4DA3FF]/50 transition-all duration-300 resize-none"
                  />
                </div>

                <button 
                  type="button"
                  className="w-full mt-4 h-[56px] rounded-2xl bg-gradient-to-r from-[#4DA3FF] to-[#A581DF] text-white font-bold text-[15px] hover:shadow-[0_0_30px_rgba(77,163,255,0.4)] transition-all duration-300 flex items-center justify-center gap-3 group/btn relative overflow-hidden isolate"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Send Message <Send className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </span>
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 z-0 bg-[linear-gradient(90deg,rgba(255,255,255,0)_30%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0)_70%)] translate-x-[-100%] group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
