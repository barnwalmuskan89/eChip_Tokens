import { Link } from "react-router-dom";
import { ArrowLeft, KeyRound } from "lucide-react";

export default function ForgotPassword() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] flex items-center justify-center p-4">
      
      {/* Main Card */}
      <div className="w-full max-w-[420px] p-10 rounded-[32px] bg-[#131D2F]/80 border border-[rgba(255,255,255,0.08)] backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
        
        {/* Glow Effects */}
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#4DA3FF]/20 blur-[100px] rounded-full pointer-events-none transition-opacity duration-1000 group-hover:opacity-100 opacity-50" />
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-[#A581DF]/20 blur-[100px] rounded-full pointer-events-none transition-opacity duration-1000 group-hover:opacity-100 opacity-50" />

        <div className="relative z-10 flex flex-col items-center">
          
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4DA3FF]/20 to-[#A581DF]/20 flex items-center justify-center border border-[#4DA3FF]/30 shadow-lg shadow-[#4DA3FF]/10">
              <KeyRound className="w-8 h-8 text-[#EBF3FF]" />
            </div>
          </div>

          <h2 className="text-3xl font-extrabold text-white text-center mb-2">Reset Password</h2>
          <p className="text-[#88A0BF] text-center mb-8 text-sm">
            Enter the email address associated with your account and we'll send you a link to reset your password.
          </p>

          <form className="flex flex-col gap-5 w-full">
            
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-wide uppercase text-[#88A0BF]">Email Address</label>
              <input 
                type="email" 
                placeholder="you@example.com" 
                className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.05)] rounded-2xl px-5 py-4 text-white placeholder:text-[#88A0BF]/30 outline-none focus:bg-[#1A253A] focus:border-[#4DA3FF]/50 focus:ring-1 focus:ring-[#4DA3FF]/50 transition-all duration-300"
              />
            </div>

            <button 
              type="button"
              className="w-full h-14 mt-2 rounded-2xl bg-gradient-to-r from-[#4DA3FF] to-[#A581DF] text-white font-bold text-[15px] hover:shadow-[0_0_30px_rgba(77,163,255,0.4)] transition-all duration-300 flex items-center justify-center relative overflow-hidden isolate group/btn"
            >
              <span className="relative z-10">Send Reset Link</span>
              <div className="absolute inset-0 z-0 bg-[linear-gradient(90deg,rgba(255,255,255,0)_30%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0)_70%)] translate-x-[-100%] group-hover/btn:animate-[shimmer_1.5s_infinite]" />
            </button>

            <Link to="/login" className="flex items-center justify-center gap-2 text-[#88A0BF] hover:text-white transition-colors text-sm font-medium mt-4">
              <ArrowLeft className="w-4 h-4" /> Back to Sign In
            </Link>

          </form>
        </div>
      </div>
    </div>
  );
}
