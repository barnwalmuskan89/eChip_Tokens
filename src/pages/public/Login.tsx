import { Link } from "react-router-dom";
import { Mail, Lock, ArrowRight } from "lucide-react";

export default function Login() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] flex items-center justify-center relative overflow-hidden p-4">
      
      {/* Background glow */}
      <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[600px] h-[600px] bg-[#4DA3FF] opacity-10 blur-[150px] rounded-full pointer-events-none" />

      {/* Auth Card */}
      <div className="w-full max-w-[420px] bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-[24px] backdrop-blur-xl p-8 z-10 animate-in slide-in-from-bottom-8 duration-700 fade-in">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 mb-8 justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4DA3FF] to-[#A581DF]">
            <span className="text-base font-bold text-white">eC</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-white">eChipTokens</span>
        </Link>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-[#88A0BF] text-sm">Sign in to your account to continue</p>
        </div>

        <form className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#88A0BF]">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-[#88A0BF]/50" />
              </div>
              <input 
                type="email" 
                placeholder="you@example.com" 
                className="w-full bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.1)] rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-[#88A0BF]/40 focus:outline-none focus:border-[#4DA3FF] transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-[#88A0BF]">Password</label>
              <a href="#" className="text-sm font-medium text-[#4DA3FF] hover:underline">Forgot password?</a>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-[#88A0BF]/50" />
              </div>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.1)] rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-[#88A0BF]/40 focus:outline-none focus:border-[#4DA3FF] transition-colors"
              />
            </div>
          </div>

          <button 
            type="button"
            className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-[#4DA3FF] to-[#A581DF] text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 group"
          >
            Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 flex items-center justify-between border-t border-[rgba(255,255,255,0.05)] pt-6">
          <p className="text-sm text-[#88A0BF]">
            Don't have an account?
          </p>
          <Link to="/register" className="text-sm font-semibold text-[#EBF3FF] hover:text-[#4DA3FF] transition-colors">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
