import { Eye, ShieldAlert, Fingerprint, KeyRound } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminLogin() {
  return (
    <div className="w-full min-h-screen bg-[#070A10] flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Security Ambient Background */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-red-900/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-900/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Main Card */}
      <div className="w-full max-w-[480px] p-10 md:p-12 rounded-[32px] bg-[#0E1522]/90 border border-white/5 backdrop-blur-2xl shadow-[0_30px_100px_rgba(0,0,0,0.5)] relative z-10">
        
        <div className="flex flex-col items-center mb-8">
          {/* Admin Logo */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 border border-white/10 shadow-lg shadow-black/50">
              <ShieldAlert className="w-6 h-6 text-red-500" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-2xl text-white leading-none tracking-tight">eChip</span>
              <span className="font-semibold text-xs text-red-500 tracking-[0.2em] uppercase mt-1">Sentinel System</span>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white text-center mb-2">Back Office Portal</h2>
          <p className="text-slate-400 text-center text-sm font-medium">Compliance & Administration Login</p>
        </div>

        {/* Security Warning */}
        <div className="w-full bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start gap-3 mb-8">
          <ShieldAlert className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <p className="text-xs text-red-400/90 leading-relaxed font-medium">
            RESTRICTED ACCESS: This system is for authorized eChip personnel only. All login attempts, actions, and IP addresses are strictly logged, monitored, and audited.
          </p>
        </div>

        <form className="flex flex-col gap-6 w-full">
          
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold tracking-widest uppercase text-slate-400">Admin Email</label>
            <div className="relative">
              <input 
                type="email" 
                placeholder="admin@echip.network" 
                className="w-full bg-[#070A10] border border-white/5 rounded-xl px-5 py-3.5 text-white placeholder:text-slate-600 outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 transition-all duration-300 font-mono text-sm"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold tracking-widest uppercase text-slate-400">Master Password</label>
            <div className="relative">
              <input 
                type="password" 
                placeholder="••••••••••••••••" 
                className="w-full bg-[#070A10] border border-white/5 rounded-xl px-5 py-3.5 text-white placeholder:text-slate-600 outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 transition-all duration-300 font-mono text-sm tracking-widest"
              />
              <button type="button" className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold tracking-widest uppercase text-slate-400 flex items-center justify-between">
              <span>2FA Authenticator</span>
              <KeyRound className="w-3.5 h-3.5 text-slate-500" />
            </label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="000 000" 
                maxLength={7}
                className="w-full bg-[#070A10] border border-white/5 rounded-xl px-5 py-3.5 text-white placeholder:text-slate-600 outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 transition-all duration-300 font-mono text-center text-lg tracking-[0.5em]"
              />
            </div>
          </div>

          <button 
            type="button"
            className="w-full h-14 mt-4 rounded-xl bg-gradient-to-r from-red-600 to-red-800 text-white font-bold text-[14px] uppercase tracking-wider hover:shadow-[0_0_30px_rgba(220,38,38,0.3)] transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <Fingerprint className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Authenticate
          </button>

          <p className="text-center text-slate-500 text-xs mt-4 font-medium">
            Lost your physical hardware key? <br/>
            <Link to="#" className="text-red-500 hover:underline mt-1 inline-block">Contact Global Security Team</Link>
          </p>

        </form>
      </div>
    </div>
  );
}
