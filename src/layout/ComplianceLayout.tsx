import { useLocation, Link } from "react-router-dom";
import { Shield, Lock, Scale, CheckCircle2, Fingerprint } from "lucide-react";

export default function ComplianceLayout({ 
  children, 
  title, 
  lastUpdated 
}: { 
  children: React.ReactNode, 
  title: string, 
  lastUpdated: string 
}) {
  const location = useLocation();
  const currentPath = location.pathname;

  const links = [
    { path: "/compliance/aml", title: "Anti-Money Laundering (AML)", icon: <Shield className="w-5 h-5" /> },
    { path: "/compliance/kyc", title: "Know Your Customer (KYC)", icon: <Fingerprint className="w-5 h-5" /> },
    { path: "/compliance/terms", title: "Terms of Service", icon: <Scale className="w-5 h-5" /> },
    { path: "/compliance/privacy", title: "Privacy Policy", icon: <Lock className="w-5 h-5" /> },
  ];

  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32">
      <div className="w-full max-w-[1280px] mx-auto px-6">
        
        <div className="mb-12 animate-in slide-in-from-bottom-4 duration-700 fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Legal & Compliance</h1>
          <p className="text-[#88A0BF] text-lg max-w-[600px]">
            We operate with complete transparency. Read our policies to understand how we protect our users and maintain regulatory standards.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Sidebar Navigation */}
          <div className="w-full lg:w-[300px] flex-shrink-0 animate-in slide-in-from-left-8 duration-700 fade-in delay-100">
            <div className="flex flex-col gap-2 sticky top-32">
              {links.map((link) => {
                const isActive = currentPath === link.path;
                return (
                  <Link 
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-3 px-5 py-4 rounded-2xl transition-all duration-300 ${
                      isActive 
                        ? 'bg-gradient-to-r from-[#4DA3FF]/10 to-[#A581DF]/10 border border-[#4DA3FF]/20 text-white shadow-[0_0_20px_rgba(77,163,255,0.05)]' 
                        : 'bg-[#131D2F]/50 border border-transparent text-[#88A0BF] hover:bg-[#131D2F] hover:text-[#EBF3FF]'
                    }`}
                  >
                    <div className={`${isActive ? 'text-[#4DA3FF]' : 'text-[#88A0BF]'}`}>
                      {link.icon}
                    </div>
                    <span className="font-semibold text-sm">{link.title}</span>
                  </Link>
                );
              })}

              <div className="mt-8 p-6 rounded-2xl bg-[#131D2F] border border-[rgba(255,255,255,0.05)] flex flex-col items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#10B981]/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Fully Audited</h4>
                  <p className="text-xs text-[#88A0BF] leading-relaxed">Our protocols undergo regular third-party security audits to ensure compliance.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 min-w-0 animate-in slide-in-from-bottom-12 duration-700 fade-in delay-200">
            <div className="p-8 md:p-12 rounded-[32px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)] backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#4DA3FF]/5 blur-[80px] rounded-full pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-8 border-b border-[rgba(255,255,255,0.05)] relative z-10">
                <h2 className="text-3xl font-bold text-white">{title}</h2>
                <div className="px-4 py-1.5 rounded-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] text-xs font-medium text-[#88A0BF] whitespace-nowrap">
                  Last Updated: {lastUpdated}
                </div>
              </div>

              <div className="relative z-10 space-y-6 text-[#88A0BF] leading-relaxed prose prose-invert max-w-none">
                {children}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
