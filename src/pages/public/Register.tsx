import { Link } from "react-router-dom";
import { Eye, ChevronDown } from "lucide-react";

export default function Register() {
  return (
    <div className="w-full min-h-screen bg-[#0E1625] flex items-center justify-center p-4">

      {/* Main Card */}
      <div
        className="flex flex-col items-center p-10 box-border bg-[#0E1625] border border-[rgba(255,255,255,0.09)] rounded-[28px]"
        style={{ width: '448px', maxWidth: '448px', boxShadow: '0px 10px 40px #131D2F' }}
      >

        {/* Header Container */}
        <div className="flex flex-row justify-center items-center w-full mb-8">
          {/* Logo */}
          <Link to="/" className="flex flex-row items-center gap-[10px]">
            <div className="flex flex-row justify-center items-center w-[36px] h-[36px] rounded-[12px]" style={{ background: 'linear-gradient(135deg, #4DA3FF 0%, #A581DF 100%)' }}>
              <span className="font-bold text-[15.1px] text-white">eC</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="font-bold text-[18px] text-[#EBF3FF]">eChipTokens</span>
            </div>
            <div className="flex flex-col items-start py-[2px] px-[6px] bg-[rgba(77,163,255,0.15)] border border-[rgba(77,163,255,0.2)] rounded-full">
              <span className="font-semibold text-[10px] leading-[15px] text-[#4DA3FF]">BETA</span>
            </div>
          </Link>
        </div>

        {/* Heading 1 */}
        <h1 className="font-bold text-[24px] leading-[32px] text-center text-[#EBF3FF] mb-2">Create your account</h1>

        {/* Subtitle */}
        <p className="font-normal text-[14px] leading-[20px] text-center text-[#88A0BF] mb-8">Join 184,000+ users worldwide.</p>

        {/* Form */}
        <form className="flex flex-col items-start gap-[20px] w-full">

          {/* Full Name */}
          <div className="flex flex-col items-start gap-[8px] w-full h-[66px]">
            <div className="flex flex-col items-start w-full h-[12px]">
              <label className="font-medium text-[12px] leading-[12px] tracking-[1.2px] uppercase text-[#88A0BF]">Full Name</label>
            </div>
            <div className="box-border flex flex-row justify-center items-start px-[16px] py-[13px] w-full h-[46px] bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[14px]">
              <input
                type="text"
                placeholder="John Doe"
                className="w-full h-[17px] font-normal text-[14px] leading-[17px] text-[#EBF3FF] placeholder:text-[#88A0BF] bg-transparent outline-none"
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col items-start gap-[8px] w-full h-[66px]">
            <div className="flex flex-col items-start w-full h-[12px]">
              <label className="font-medium text-[12px] leading-[12px] tracking-[1.2px] uppercase text-[#88A0BF]">Email</label>
            </div>
            <div className="box-border flex flex-row justify-center items-start px-[16px] py-[13px] w-full h-[46px] bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[14px]">
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full h-[17px] font-normal text-[14px] leading-[17px] text-[#EBF3FF] placeholder:text-[#88A0BF] bg-transparent outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col items-start gap-[8px] w-full h-[78px]">
            <div className="flex flex-col items-start w-full h-[12px]">
              <label className="font-medium text-[12px] leading-[12px] tracking-[1.2px] uppercase text-[#88A0BF]">Password</label>
            </div>
            <div className="flex flex-col items-start w-full h-[46px] relative isolate">
              <div className="box-border flex flex-row justify-center items-start px-[16px] pr-[40px] py-[13px] w-full h-[46px] bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[14px] z-0">
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full h-[17px] font-normal text-[14px] leading-[17px] text-[#EBF3FF] placeholder:text-[#88A0BF] bg-transparent outline-none"
                />
              </div>
              <div className="absolute w-[16px] right-[12px] top-[32.61%] bottom-[32.61%] z-10 text-[#88A0BF]">
                <Eye className="w-4 h-4" />
              </div>
            </div>
            {/* Password Strength Meter */}
            <div className="flex flex-row justify-center items-start gap-[4px] w-full h-[4px]">
              <div className="flex-1 h-[4px] bg-[rgba(255,255,255,0.09)] rounded-full" />
              <div className="flex-1 h-[4px] bg-[rgba(255,255,255,0.09)] rounded-full" />
              <div className="flex-1 h-[4px] bg-[rgba(255,255,255,0.09)] rounded-full" />
              <div className="flex-1 h-[4px] bg-[rgba(255,255,255,0.09)] rounded-full" />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col items-start gap-[8px] w-full h-[66px]">
            <div className="flex flex-col items-start w-full h-[12px]">
              <label className="font-medium text-[12px] leading-[12px] tracking-[1.2px] uppercase text-[#88A0BF]">Confirm Password</label>
            </div>
            <div className="box-border flex flex-row justify-center items-start px-[16px] py-[13px] w-full h-[46px] bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[14px]">
              <input
                type="password"
                placeholder="••••••••"
                className="w-full h-[17px] font-normal text-[14px] leading-[17px] text-[#EBF3FF] placeholder:text-[#88A0BF] bg-transparent outline-none"
              />
            </div>
          </div>

          {/* Country */}
          <div className="flex flex-col items-start gap-[8px] w-full h-[65px]">
            <div className="flex flex-col items-start w-full h-[12px]">
              <label className="font-medium text-[12px] leading-[12px] tracking-[1.2px] uppercase text-[#88A0BF]">Country</label>
            </div>
            <div className="box-border flex flex-row justify-between items-center px-[20px] py-[12.5px] w-full h-[45px] bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[14px] cursor-pointer">
              <span className="font-normal text-[14px] leading-[16px] text-[#EBF3FF]">Select your country</span>
              <ChevronDown className="w-4 h-4 text-[#88A0BF]" />
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="flex flex-row items-start gap-[8px] w-full h-[40px]">
            <div className="flex flex-col items-start pt-[2px]">
              <div className="box-border w-[13px] h-[13px] bg-white border border-[#767676] rounded-[2.5px]" />
            </div>
            <div className="flex flex-col items-start pr-[48.12px] h-[40px]">
              <p className="font-normal text-[14px] leading-[20px] text-[#B7C7DC]">I am 18+ and agree to the Terms of Service and Privacy Policy</p>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="button"
            className="flex flex-row justify-center items-center py-[12px] w-full h-[44px] rounded-[14px] relative isolate overflow-hidden group"
            style={{ background: 'linear-gradient(96.57deg, #4DA3FF 0%, #A581DF 100%)' }}
          >
            <span className="font-semibold text-[14px] leading-[20px] text-white text-center z-10">Create account</span>
            <div className="absolute inset-0 z-0 bg-[linear-gradient(90deg,rgba(255,255,255,0)_30%,rgba(255,255,255,0.12)_50%,rgba(255,255,255,0)_70%)] translate-x-[-100%] group-hover:animate-[shimmer_2s_infinite]" />
          </button>

          {/* Divider */}
          <div className="flex flex-row items-center pt-[20px] gap-[12px] w-full h-[36px]">
            <div className="flex-1 h-[1px] bg-[rgba(255,255,255,0.09)]" />
            <span className="font-normal text-[12px] leading-[16px] text-[#88A0BF]">or continue with</span>
            <div className="flex-1 h-[1px] bg-[rgba(255,255,255,0.09)]" />
          </div>

          {/* Social Buttons */}
          <div className="w-full h-[62px] relative mt-1">
            <button type="button" className="box-border flex flex-col justify-center items-center py-[10px] w-[185.19px] h-[42px] absolute left-[0px] top-[0px] border border-[rgba(255,255,255,0.09)] rounded-[14px] hover:bg-[rgba(255,255,255,0.05)] transition-colors">
              <span className="font-medium text-[14px] leading-[20px] text-[#EBF3FF] text-center">Google</span>
            </button>
            <button type="button" className="box-border flex flex-col justify-center items-center py-[10px] w-[185.11px] h-[42px] absolute left-[197px] top-[0px] border border-[rgba(255,255,255,0.09)] rounded-[14px] hover:bg-[rgba(255,255,255,0.05)] transition-colors">
              <span className="font-medium text-[14px] leading-[20px] text-[#EBF3FF] text-center">MetaMask</span>
            </button>
          </div>

          {/* Footer Link */}
          <div className="flex flex-col items-center pt-[10px] w-full h-[40px]">
            <p className="font-normal text-[14px] leading-[20px] text-center text-[#88A0BF]">
              Already have an account? <Link to="/login" className="text-[#4DA3FF] hover:underline">Sign in</Link>
            </p>
          </div>

        </form>
      </div>
    </div>
  );
}
