import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { ChevronRight, Wallet, Gamepad2, CreditCard, ShieldCheck, TrendingUp, Dices, Spade, Trophy, UserPlus, Banknote, UserCheck, Globe, Lock, Scale, FileWarning, History, Star, ArrowRight, MessageSquare, Send, Briefcase, Code } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[800px] flex items-center justify-center overflow-hidden pt-20 pb-32">
        {/* Glow Effects */}
        <div className="absolute top-1/4 right-1/4 h-[500px] w-[500px] rounded-full bg-[var(--primary)]/10 blur-[80px] -z-10" />
        <div className="absolute bottom-1/4 left-1/4 h-[400px] w-[400px] rounded-full bg-[var(--secondary)]/10 blur-[80px] -z-10" />

        <div className="mx-auto max-w-[1280px] w-full px-8 flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
          
          {/* Left Column - Text Content */}
          <div className="flex-1 flex flex-col items-start text-left max-w-[600px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/20 bg-[var(--primary)]/10 px-4 py-1.5 mb-8">
              <span className="h-2 w-2 rounded-full bg-[var(--primary)] animate-pulse" />
              <span className="text-sm font-medium text-[var(--primary)]">Now live — Crash, Poker, and more</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text)] mb-6 leading-[1.1]">
              The Global Gaming <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">Finance Layer</span>
            </h1>

            <p className="text-lg text-[var(--text-soft)] mb-10 leading-relaxed max-w-[530px]">
              Wallets. Provably fair gaming. Seamless crypto payments. Built for the next billion users.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Link to="/app">
                <Button size="lg" className="h-12 px-8 text-sm font-semibold bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] border-0 rounded-[14px]">
                  Start Playing
                </Button>
              </Link>
              <Button variant="ghost" size="lg" className="h-12 px-8 text-sm font-semibold border border-[var(--line)] bg-transparent hover:bg-white/5 rounded-[14px]">
                Read the Whitepaper
              </Button>
            </div>

            {/* Inline Stats */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-[var(--text)]">184,000+</span>
                <span className="text-[var(--text-muted)]">users</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-[var(--text-muted)]" />
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-[var(--text)]">62</span>
                <span className="text-[var(--text-muted)]">countries</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-[var(--text-muted)]" />
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-[var(--text)]">$24M+</span>
                <span className="text-[var(--text-muted)]">processed</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-[var(--text-muted)]" />
              <div className="flex items-center gap-1.5">
                <span className="font-medium text-[var(--success)]">Licensed & compliant</span>
              </div>
            </div>
          </div>

          {/* Right Column - Floating Wallet Card */}
          <div className="flex-1 flex justify-center lg:justify-end w-full relative">
            <div className="w-full max-w-[340px] rounded-[24px] border border-[var(--line)] bg-[var(--bg-panel)]/80 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.2)] p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="text-xs font-medium text-[var(--text-muted)] tracking-widest">WALLET BALANCE</div>
                <div className="h-2 w-2 rounded-full bg-[var(--success)]" />
              </div>
              
              <div className="mb-6">
                <div className="text-3xl font-bold text-[var(--text)] mb-1">12,847.50</div>
                <div className="text-sm text-[var(--text-muted)]">≈ $3,842.25 USD</div>
              </div>

              <div className="flex flex-col gap-3">
                {/* ECHIP Row */}
                <div className="flex items-center justify-between rounded-[14px] border border-[var(--line)] bg-[var(--bg)]/50 p-3">
                  <div className="font-semibold text-sm text-[var(--text)]">ECHIP</div>
                  <div className="text-right">
                    <div className="font-medium text-sm text-[var(--text)]">12,847.50</div>
                    <div className="text-xs text-[var(--success)]">+4.2%</div>
                  </div>
                </div>

                {/* USDC Row */}
                <div className="flex items-center justify-between rounded-[14px] border border-[var(--line)] bg-[var(--bg)]/50 p-3">
                  <div className="font-semibold text-sm text-[var(--text)]">USDC</div>
                  <div className="text-right">
                    <div className="font-medium text-sm text-[var(--text)]">1,250.00</div>
                    <div className="text-xs text-[var(--success)]">0.0%</div>
                  </div>
                </div>

                {/* TRX Row */}
                <div className="flex items-center justify-between rounded-[14px] border border-[var(--line)] bg-[var(--bg)]/50 p-3">
                  <div className="font-semibold text-sm text-[var(--text)]">TRX</div>
                  <div className="text-right">
                    <div className="font-medium text-sm text-[var(--text)]">8,420.80</div>
                    <div className="text-xs text-[var(--success)]">+1.8%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Metrics Bar */}
      <section className="w-full border-y border-[rgba(255,255,255,0.09)] bg-[#0E1625] py-8">
        <div className="mx-auto w-full max-w-[1280px] px-8">
          <div className="flex flex-wrap items-center justify-between divide-x divide-[rgba(255,255,255,0.09)]">
            <div className="flex-1 flex flex-col items-center justify-center min-w-[200px] py-2">
              <div className="text-[30px] font-bold text-[var(--primary)] leading-[36px] mb-1">$24,840,112</div>
              <div className="text-[12px] font-medium text-[#88A0BF] tracking-[1.2px] uppercase">Total Volume</div>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center min-w-[200px] py-2">
              <div className="text-[30px] font-bold text-[var(--primary)] leading-[36px] mb-1">184,290</div>
              <div className="text-[12px] font-medium text-[#88A0BF] tracking-[1.2px] uppercase">Active Users</div>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center min-w-[200px] py-2">
              <div className="text-[30px] font-bold text-[var(--primary)] leading-[36px] mb-1">128</div>
              <div className="text-[12px] font-medium text-[#88A0BF] tracking-[1.2px] uppercase">Active Tables</div>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center min-w-[200px] py-2">
              <div className="text-[30px] font-bold text-[var(--primary)] leading-[36px] mb-1">62</div>
              <div className="text-[12px] font-medium text-[#88A0BF] tracking-[1.2px] uppercase">Countries</div>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem & Gaming Combined Layout */}
      <div className="w-full flex flex-col items-center px-8 py-32 gap-[120px]">
        {/* Ecosystem Section */}
        <section id="ecosystem" className="w-full max-w-[1280px] flex flex-col gap-16">
          <div className="flex flex-col">
            <div className="text-[12px] font-medium text-[var(--primary)] tracking-[1.2px] uppercase mb-4">
              THE ECOSYSTEM
            </div>
            <h2 className="text-[36px] font-semibold text-[var(--text)] leading-[43px] mb-4">
              Everything you need, in one platform
            </h2>
            <p className="text-[16px] text-[#B7C7DC] leading-[27px] max-w-[672px]">
              eChip Tokens is a unified ecosystem — wallet, gaming, payments, and compliance — all connected through the eChip token.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Smart Wallet */}
            <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] shadow-[0_10px_40px_rgba(19,29,47,0.5)] rounded-[24px] p-8 flex flex-col transition-transform hover:-translate-y-1 duration-300">
              <div className="h-12 w-12 rounded-[12px] bg-[rgba(77,163,255,0.1)] flex items-center justify-center mb-6">
                <Wallet className="h-6 w-6 text-[#4DA3FF]" strokeWidth={1.5} />
              </div>
              <h3 className="text-[22px] font-semibold text-[#EBF3FF] leading-[29px] mb-3">Smart Wallet</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px] mb-8 flex-1">
                Multi-asset wallet supporting eChip, USDC, and TRX with on-chain settlement and instant transfers.
              </p>
              <Link to="/app/wallet" className="text-[#4DA3FF] text-[14px] font-medium inline-flex items-center hover:opacity-80 transition-opacity">
                Explore Wallet <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {/* Gaming Platform */}
            <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] shadow-[0_10px_40px_rgba(19,29,47,0.5)] rounded-[24px] p-8 flex flex-col transition-transform hover:-translate-y-1 duration-300">
              <div className="h-12 w-12 rounded-[12px] bg-[rgba(165,129,223,0.1)] flex items-center justify-center mb-6">
                <Gamepad2 className="h-6 w-6 text-[#A581DF]" strokeWidth={1.5} />
              </div>
              <h3 className="text-[22px] font-semibold text-[#EBF3FF] leading-[29px] mb-3">Gaming Platform</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px] mb-8 flex-1">
                Provably fair Crash, Slots, Blackjack, and Poker. Real-time multiplayer with on-chain bet verification.
              </p>
              <Link to="/app/gaming" className="text-[#A581DF] text-[14px] font-medium inline-flex items-center hover:opacity-80 transition-opacity">
                View Games <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {/* Payments */}
            <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] shadow-[0_10px_40px_rgba(19,29,47,0.5)] rounded-[24px] p-8 flex flex-col transition-transform hover:-translate-y-1 duration-300">
              <div className="h-12 w-12 rounded-[12px] bg-[rgba(33,202,145,0.1)] flex items-center justify-center mb-6">
                <CreditCard className="h-6 w-6 text-[#21CA91]" strokeWidth={1.5} />
              </div>
              <h3 className="text-[22px] font-semibold text-[#EBF3FF] leading-[29px] mb-3">Payments</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px] mb-8 flex-1">
                Fiat on-ramp and off-ramp via Sentinel. Buy crypto with a card, cash out in seconds.
              </p>
              <Link to="/app/payments" className="text-[#21CA91] text-[14px] font-medium inline-flex items-center hover:opacity-80 transition-opacity">
                See Payments <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {/* Compliance */}
            <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] shadow-[0_10px_40px_rgba(19,29,47,0.5)] rounded-[24px] p-8 flex flex-col transition-transform hover:-translate-y-1 duration-300">
              <div className="h-12 w-12 rounded-[12px] bg-[rgba(245,177,61,0.1)] flex items-center justify-center mb-6">
                <ShieldCheck className="h-6 w-6 text-[#F5B13D]" strokeWidth={1.5} />
              </div>
              <h3 className="text-[22px] font-semibold text-[#EBF3FF] leading-[29px] mb-3">Compliance</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px] mb-8 flex-1">
                FCA-aligned AML and KYC framework with travel rule compliance, SAR reporting, and risk scoring.
              </p>
              <a href="#" className="text-[#F5B13D] text-[14px] font-medium inline-flex items-center hover:opacity-80 transition-opacity">
                Compliance Docs <ChevronRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Gaming Preview */}
        <section id="gaming" className="w-full max-w-[1280px] flex flex-col gap-16">
          <div className="flex flex-col">
            <div className="text-[12px] font-medium text-[var(--primary)] tracking-[1.2px] uppercase mb-4">
              GAMING
            </div>
            <h2 className="text-[36px] font-semibold text-[var(--text)] leading-[43px] mb-4">
              Play provably fair. Win in eChip.
            </h2>
            <p className="text-[16px] text-[#B7C7DC] leading-[27px] max-w-[672px]">
              Every game outcome is verifiable on-chain. No manipulation. No house tricks. Just transparent math.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Crash */}
            <div className="bg-[#172436] border border-[rgba(255,255,255,0.09)] shadow-[0_10px_40px_rgba(19,29,47,0.5)] rounded-[24px] px-6 py-6 flex flex-col transition-transform hover:-translate-y-1 duration-300">
              <div className="flex items-center justify-between mb-6">
                <TrendingUp className="h-8 w-8 text-[#4DA3FF]" strokeWidth={1.5} />
                <div className="bg-[rgba(33,202,145,0.2)] text-[#21CA91] text-[12px] font-semibold px-2 py-0.5 rounded-full">
                  Live
                </div>
              </div>
              <h3 className="text-[22px] font-semibold text-[#EBF3FF] leading-[29px] mb-3">Crash</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[20px] mb-6 flex-1">
                Watch the multiplier climb. Cash out before it crashes.
              </p>
              <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[14px] px-3 py-1.5 self-start">
                <span className="font-mono font-bold text-[12px] text-[#88A0BF]">Up to 1000x</span>
              </div>
            </div>

            {/* Slots */}
            <div className="bg-[#172436] border border-[rgba(255,255,255,0.09)] shadow-[0_10px_40px_rgba(19,29,47,0.5)] rounded-[24px] px-6 py-6 flex flex-col transition-transform hover:-translate-y-1 duration-300">
              <div className="flex items-center justify-between mb-6">
                <Dices className="h-8 w-8 text-[#4DA3FF]" strokeWidth={1.5} />
                <div className="bg-[rgba(255,92,119,0.2)] text-[#FF5C77] text-[12px] font-semibold px-2 py-0.5 rounded-full">
                  Hot
                </div>
              </div>
              <h3 className="text-[22px] font-semibold text-[#EBF3FF] leading-[29px] mb-3">Slots</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[20px] mb-6 flex-1">
                95%+ RTP certified slot machines with bonus rounds.
              </p>
              <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[14px] px-3 py-1.5 self-start">
                <span className="font-mono font-bold text-[12px] text-[#88A0BF]">95.1% RTP</span>
              </div>
            </div>

            {/* Blackjack */}
            <div className="bg-[#172436] border border-[rgba(255,255,255,0.09)] shadow-[0_10px_40px_rgba(19,29,47,0.5)] rounded-[24px] px-6 py-6 flex flex-col transition-transform hover:-translate-y-1 duration-300">
              <div className="flex items-center justify-between mb-6">
                <Spade className="h-8 w-8 text-[#4DA3FF]" strokeWidth={1.5} />
                <div className="bg-[rgba(77,163,255,0.2)] text-[#4DA3FF] text-[12px] font-semibold px-2 py-0.5 rounded-full">
                  Multiplayer
                </div>
              </div>
              <h3 className="text-[22px] font-semibold text-[#EBF3FF] leading-[29px] mb-3">Blackjack</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[20px] mb-6 flex-1">
                Classic 21 with live multiplayer tables and side bets.
              </p>
              <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[14px] px-3 py-1.5 self-start">
                <span className="font-mono font-bold text-[12px] text-[#88A0BF]">98.7% RTP</span>
              </div>
            </div>

            {/* Poker */}
            <div className="bg-[#172436] border border-[rgba(255,255,255,0.09)] shadow-[0_10px_40px_rgba(19,29,47,0.5)] rounded-[24px] px-6 py-6 flex flex-col transition-transform hover:-translate-y-1 duration-300">
              <div className="flex items-center justify-between mb-6">
                <Trophy className="h-8 w-8 text-[#4DA3FF]" strokeWidth={1.5} />
                <div className="bg-[rgba(165,129,223,0.2)] text-[#A581DF] text-[12px] font-semibold px-2 py-0.5 rounded-full">
                  Tournaments
                </div>
              </div>
              <h3 className="text-[22px] font-semibold text-[#EBF3FF] leading-[29px] mb-3">Poker</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[20px] mb-6 flex-1">
                Texas Hold'em cash tables and weekly tournament events.
              </p>
              <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[14px] px-3 py-1.5 self-start">
                <span className="font-mono font-bold text-[12px] text-[#88A0BF]">Rake 4%</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <Link to="/app/gaming">
              <Button className="h-11 px-8 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] border-0 text-white rounded-[14px] font-semibold">
                Enter Gaming Lobby
              </Button>
            </Link>
          </div>
        </section>
      </div>

      {/* GET STARTED Section */}
      <section id="get-started" className="w-full flex flex-col items-center px-8 py-32 overflow-hidden">
        <div className="w-full max-w-[1280px] flex flex-col gap-16">
          <div className="flex flex-col">
            <div className="text-[12px] font-medium text-[var(--primary)] tracking-[1.2px] uppercase mb-4">
              GET STARTED
            </div>
            <h2 className="text-[36px] font-semibold text-[#EBF3FF] leading-[43px]">
              Up and running in minutes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative mt-4">
            
            {/* Step 1 */}
            <div className="relative flex flex-col">
              <div className="relative mb-6">
                <div className="absolute -top-4 -left-4 text-[72px] font-bold text-[rgba(77,163,255,0.08)] leading-none select-none">
                  01
                </div>
                <div className="w-14 h-14 bg-[rgba(77,163,255,0.1)] rounded-xl flex items-center justify-center relative z-10">
                  <UserPlus className="h-7 w-7 text-[#4DA3FF]" strokeWidth={1.5} />
                </div>
                {/* Horizontal Dashed Divider (only on desktop) */}
                <div className="hidden md:block absolute top-[27px] left-[70%] w-[80%] border-t-2 border-dashed border-[rgba(77,163,255,0.3)] z-0" />
              </div>
              <h3 className="text-[22px] font-semibold text-[#EBF3FF] leading-[29px] mb-3">Create your account</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px] max-w-[320px]">
                Register with email. Complete KYC verification in under 5 minutes. Available in 62 countries.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col">
              <div className="relative mb-6">
                <div className="absolute -top-4 -left-4 text-[72px] font-bold text-[rgba(77,163,255,0.08)] leading-none select-none">
                  02
                </div>
                <div className="w-14 h-14 bg-[rgba(77,163,255,0.1)] rounded-xl flex items-center justify-center relative z-10">
                  <Banknote className="h-7 w-7 text-[#4DA3FF]" strokeWidth={1.5} />
                </div>
                {/* Horizontal Dashed Divider (only on desktop) */}
                <div className="hidden md:block absolute top-[27px] left-[70%] w-[80%] border-t-2 border-dashed border-[rgba(77,163,255,0.3)] z-0" />
              </div>
              <h3 className="text-[22px] font-semibold text-[#EBF3FF] leading-[29px] mb-3">Fund your wallet</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px] max-w-[320px]">
                Deposit via card, bank transfer, or crypto. eChip, USDC, and TRX supported from day one.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative flex flex-col">
              <div className="relative mb-6">
                <div className="absolute -top-4 -left-4 text-[72px] font-bold text-[rgba(77,163,255,0.08)] leading-none select-none">
                  03
                </div>
                <div className="w-14 h-14 bg-[rgba(77,163,255,0.1)] rounded-xl flex items-center justify-center relative z-10">
                  <Trophy className="h-7 w-7 text-[#4DA3FF]" strokeWidth={1.5} />
                </div>
              </div>
              <h3 className="text-[22px] font-semibold text-[#EBF3FF] leading-[29px] mb-3">Play, earn, and withdraw</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px] max-w-[320px]">
                Win eChip across our gaming platform. Cash out anytime via instant off-ramp.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ECHIP TOKEN Section */}
      <section id="token" className="w-full flex flex-col items-center px-8 py-32">
        <div className="w-full max-w-[1280px] flex flex-col gap-16">
          <div className="flex flex-col">
            <div className="text-[12px] font-medium text-[var(--primary)] tracking-[1.2px] uppercase mb-4">
              ECHIP TOKEN
            </div>
            <h2 className="text-[36px] font-semibold text-[#EBF3FF] leading-[43px] mb-4">
              A token built for utility, not speculation
            </h2>
            <p className="text-[16px] text-[#B7C7DC] leading-[27px] max-w-[672px]">
              eChip powers every transaction in the ecosystem — from bet settlement to staking rewards to merchant fees.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-4">
            {/* Left Column: Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col justify-center h-[108px]">
                <div className="text-[12px] font-medium text-[#88A0BF] tracking-[1.2px] uppercase mb-1">Total Supply</div>
                <div className="text-[20px] font-bold text-[#EBF3FF] leading-[28px]">1,000,000,000</div>
                <div className="text-[12px] text-[#88A0BF]">ECHIP</div>
              </div>
              
              <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col justify-center h-[108px]">
                <div className="text-[12px] font-medium text-[#88A0BF] tracking-[1.2px] uppercase mb-1">Staking APY</div>
                <div className="text-[20px] font-bold text-[#EBF3FF] leading-[28px]">Up to 18%</div>
              </div>
              
              <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col justify-center h-[108px]">
                <div className="text-[12px] font-medium text-[#88A0BF] tracking-[1.2px] uppercase mb-1">Burned To Date</div>
                <div className="text-[20px] font-bold text-[#EBF3FF] leading-[28px]">14,200,000</div>
                <div className="text-[12px] text-[#88A0BF]">ECHIP</div>
              </div>
              
              <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col justify-center h-[108px]">
                <div className="text-[12px] font-medium text-[#88A0BF] tracking-[1.2px] uppercase mb-1">Circulating</div>
                <div className="text-[20px] font-bold text-[#EBF3FF] leading-[28px]">420,000,000</div>
                <div className="text-[12px] text-[#88A0BF]">ECHIP</div>
              </div>
            </div>

            {/* Right Column: Chart & Legend */}
            <div className="flex flex-col md:flex-row items-center gap-12">
              {/* Donut Chart SVG */}
              <div className="relative w-[220px] h-[220px] flex-shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  {/* Circle background (optional) */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="24" />
                  
                  {/* Public Sale 10% (36) */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#FF5C77" strokeWidth="24" 
                    strokeDasharray="23.8 238" strokeDashoffset="0" />
                  
                  {/* Team & Advisors 10% (36) */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#F5B13D" strokeWidth="24" 
                    strokeDasharray="23.8 238" strokeDashoffset="-23.8" />
                  
                  {/* Treasury 20% (72) */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#21CA91" strokeWidth="24" 
                    strokeDasharray="47.6 238" strokeDashoffset="-47.6" />
                  
                  {/* Staking Pool 25% (90) */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#A581DF" strokeWidth="24" 
                    strokeDasharray="59.5 238" strokeDashoffset="-95.2" />
                  
                  {/* Gaming Rewards 35% (126) */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#4DA3FF" strokeWidth="24" 
                    strokeDasharray="83.3 238" strokeDashoffset="-154.7" />
                </svg>
                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-bold text-[20px] text-[#EBF3FF] leading-[24px]">1B</span>
                  <span className="text-[12px] text-[#88A0BF] leading-[15px]">ECHIP</span>
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap md:flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#4DA3FF]" />
                  <span className="text-[14px] text-[#B7C7DC] w-[112px]">Gaming Rewards</span>
                  <span className="text-[14px] text-[#88A0BF]">35%</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#A581DF]" />
                  <span className="text-[14px] text-[#B7C7DC] w-[112px]">Staking Pool</span>
                  <span className="text-[14px] text-[#88A0BF]">25%</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#21CA91]" />
                  <span className="text-[14px] text-[#B7C7DC] w-[112px]">Treasury</span>
                  <span className="text-[14px] text-[#88A0BF]">20%</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#F5B13D]" />
                  <span className="text-[14px] text-[#B7C7DC] w-[112px]">Team & Advisors</span>
                  <span className="text-[14px] text-[#88A0BF]">10%</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#FF5C77]" />
                  <span className="text-[14px] text-[#B7C7DC] w-[112px]">Public Sale</span>
                  <span className="text-[14px] text-[#88A0BF]">10%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mt-4">
            <div className="bg-[rgba(77,163,255,0.1)] border border-[rgba(77,163,255,0.2)] rounded-full px-5 py-2 text-[14px] font-medium text-[#4DA3FF]">
              Deflationary burns
            </div>
            <div className="bg-[rgba(77,163,255,0.1)] border border-[rgba(77,163,255,0.2)] rounded-full px-5 py-2 text-[14px] font-medium text-[#4DA3FF]">
              Governance rights
            </div>
            <div className="bg-[rgba(77,163,255,0.1)] border border-[rgba(77,163,255,0.2)] rounded-full px-5 py-2 text-[14px] font-medium text-[#4DA3FF]">
              Staking rewards
            </div>
          </div>

        </div>
      </section>

      {/* Trust & Safety Section */}
      <section id="trust" className="w-full border-y border-[rgba(255,255,255,0.09)] bg-[#0E1625] flex flex-col items-center px-8 py-28">
        <div className="w-full max-w-[1280px] flex flex-col gap-10">
          <div className="flex flex-col">
            <div className="text-[12px] font-medium text-[#4DA3FF] tracking-[1.2px] uppercase mb-4">
              TRUST & SAFETY
            </div>
            <h2 className="text-[36px] font-semibold text-[#EBF3FF] leading-[43px] mb-4">
              Regulated. Audited. Transparent.
            </h2>
            <p className="text-[16px] text-[#B7C7DC] leading-[27px] max-w-[672px]">
              We operate under institutional-grade compliance frameworks across all active jurisdictions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-2">
            {/* AML & KYC */}
            <div className="bg-[rgba(19,29,47,0.5)] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col transition-colors hover:bg-[rgba(19,29,47,0.8)]">
              <UserCheck className="h-8 w-8 text-[#4DA3FF] mb-4" strokeWidth={1.5} />
              <h3 className="text-[16px] font-semibold text-[#EBF3FF] leading-[24px] mb-2">AML & KYC</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px]">
                Identity verification for every user. Travel rule compliant. Real-time risk scoring.
              </p>
            </div>

            {/* Multi-jurisdiction */}
            <div className="bg-[rgba(19,29,47,0.5)] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col transition-colors hover:bg-[rgba(19,29,47,0.8)]">
              <Globe className="h-8 w-8 text-[#4DA3FF] mb-4" strokeWidth={1.5} />
              <h3 className="text-[16px] font-semibold text-[#EBF3FF] leading-[24px] mb-2">Multi-jurisdiction</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px]">
                FCA-aligned for UK. FinCEN registered for US. EU STR reporting ready.
              </p>
            </div>

            {/* Data Security */}
            <div className="bg-[rgba(19,29,47,0.5)] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col transition-colors hover:bg-[rgba(19,29,47,0.8)]">
              <Lock className="h-8 w-8 text-[#4DA3FF] mb-4" strokeWidth={1.5} />
              <h3 className="text-[16px] font-semibold text-[#EBF3FF] leading-[24px] mb-2">Data Security</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px]">
                End-to-end encrypted. SOC 2 audit in progress. No user data sold.
              </p>
            </div>

            {/* Provably Fair */}
            <div className="bg-[rgba(19,29,47,0.5)] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col transition-colors hover:bg-[rgba(19,29,47,0.8)]">
              <Scale className="h-8 w-8 text-[#4DA3FF] mb-4" strokeWidth={1.5} />
              <h3 className="text-[16px] font-semibold text-[#EBF3FF] leading-[24px] mb-2">Provably Fair</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px]">
                All game outcomes verifiable on-chain via cryptographic seed verification.
              </p>
            </div>

            {/* SAR Reporting */}
            <div className="bg-[rgba(19,29,47,0.5)] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col transition-colors hover:bg-[rgba(19,29,47,0.8)]">
              <FileWarning className="h-8 w-8 text-[#4DA3FF] mb-4" strokeWidth={1.5} />
              <h3 className="text-[16px] font-semibold text-[#EBF3FF] leading-[24px] mb-2">SAR Reporting</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px]">
                Automated Suspicious Activity Report generation and regulator-ready export.
              </p>
            </div>

            {/* Audit Trail */}
            <div className="bg-[rgba(19,29,47,0.5)] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col transition-colors hover:bg-[rgba(19,29,47,0.8)]">
              <History className="h-8 w-8 text-[#4DA3FF] mb-4" strokeWidth={1.5} />
              <h3 className="text-[16px] font-semibold text-[#EBF3FF] leading-[24px] mb-2">Audit Trail</h3>
              <p className="text-[14px] text-[#B7C7DC] leading-[23px]">
                Every admin action logged. Immutable audit log with full reviewer accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="w-full flex flex-col items-center px-8 py-32 overflow-hidden relative">
        <div className="w-full max-w-[1280px] flex flex-col gap-16">
          <div className="flex flex-col">
            <div className="text-[12px] font-medium text-[#4DA3FF] tracking-[1.2px] uppercase mb-4">
              COMMUNITY
            </div>
            <h2 className="text-[36px] font-semibold text-[#EBF3FF] leading-[43px]">
              Trusted by players and builders
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Review 1 */}
            <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col gap-4 transition-transform hover:-translate-y-1 duration-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[rgba(77,163,255,0.15)] flex items-center justify-center">
                  <span className="text-[#4DA3FF] font-bold text-[14px]">AM</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-[14px] text-[#EBF3FF] leading-[20px]">Alice M.</span>
                  <span className="text-[12px] text-[#88A0BF] leading-[16px]">Ghana</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
              </div>
              <p className="italic text-[14px] text-[#B7C7DC] leading-[23px]">
                "The fastest crypto withdrawal I have ever done. Off-ramp to my bank in under 3 minutes."
              </p>
            </div>

            {/* Review 2 */}
            <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col gap-4 transition-transform hover:-translate-y-1 duration-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[rgba(77,163,255,0.15)] flex items-center justify-center">
                  <span className="text-[#4DA3FF] font-bold text-[14px]">KO</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-[14px] text-[#EBF3FF] leading-[20px]">Kwame O.</span>
                  <span className="text-[12px] text-[#88A0BF] leading-[16px]">Nigeria</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
              </div>
              <p className="italic text-[14px] text-[#B7C7DC] leading-[23px]">
                "Crash game is insane. Provably fair means I actually trust the platform."
              </p>
            </div>

            {/* Review 3 */}
            <div className="bg-[#131D2F] border border-[rgba(255,255,255,0.09)] rounded-[24px] p-6 flex flex-col gap-4 transition-transform hover:-translate-y-1 duration-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[rgba(77,163,255,0.15)] flex items-center justify-center">
                  <span className="text-[#4DA3FF] font-bold text-[14px]">Du</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-[14px] text-[#EBF3FF] leading-[20px]">Dev user</span>
                  <span className="text-[12px] text-[#88A0BF] leading-[16px]">UK</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
                <Star className="w-3.5 h-3.5 text-[#F5B13D] fill-[#F5B13D]" />
              </div>
              <p className="italic text-[14px] text-[#B7C7DC] leading-[23px]">
                "The API is clean and the SDKs are well-documented. Integrated merchant payments in an afternoon."
              </p>
            </div>
          </div>

          {/* Trusted Tech Partner Logos / Badges */}
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 mt-8 opacity-50">
            <span className="font-semibold text-[14px] tracking-[0.35px] text-[#88A0BF]">Sentinel Payments</span>
            <span className="font-semibold text-[14px] tracking-[0.35px] text-[#88A0BF]">TronLink</span>
            <span className="font-semibold text-[14px] tracking-[0.35px] text-[#88A0BF]">TRC-20</span>
            <span className="font-semibold text-[14px] tracking-[0.35px] text-[#88A0BF]">CoinGecko</span>
            <span className="font-semibold text-[14px] tracking-[0.35px] text-[#88A0BF]">Chainalysis</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* CTA Section */}
      <section className="w-full border-y border-[rgba(255,255,255,0.09)] py-20 px-8 flex flex-col items-center" style={{ background: 'linear-gradient(99.71deg, rgba(77, 163, 255, 0.08) 0%, rgba(159, 122, 234, 0.08) 100%)' }}>
        <div className="w-full max-w-[1280px] flex flex-col items-center gap-4">
          <h2 className="text-[36px] font-semibold text-[#EBF3FF] leading-[43px] text-center">
            Ready to join the ecosystem?
          </h2>
          <p className="text-[16px] text-[#B7C7DC] leading-[27px] text-center max-w-[412px]">
            Create your account in 2 minutes. Start with zero fees.
          </p>
          
          <div className="flex flex-row flex-wrap justify-center items-center gap-3 mt-4">
            <Link to="/register" className="relative overflow-hidden group flex items-center justify-center h-[50px] px-8 gap-2 rounded-[14px]" style={{ background: 'linear-gradient(102.43deg, #4DA3FF 0%, #A581DF 100%)' }}>
              {/* Shine effect overlay */}
              <div className="absolute inset-0 translate-x-[-100%] group-hover:animate-[shimmer_2s_infinite]" style={{ background: 'linear-gradient(90deg, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0.12) 50%, rgba(255, 255, 255, 0) 70%)' }} />
              <span className="font-semibold text-[14px] leading-[20px] text-white relative z-10">Create Free Account</span>
              <ArrowRight className="w-4 h-4 text-white relative z-10" />
            </Link>
            
            <Link to="/docs" className="flex items-center justify-center h-[50px] px-8 rounded-[14px] border border-[rgba(255,255,255,0.09)] transition-colors hover:bg-[rgba(255,255,255,0.05)]">
              <span className="font-semibold text-[14px] leading-[20px] text-[#EBF3FF]">Read Documentation</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="w-full bg-[#0E1625] pt-16 flex flex-col items-center border-t border-[rgba(255,255,255,0.09)]">
        <div className="w-full max-w-[1280px] px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16">
          
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #4DA3FF 0%, #A581DF 100%)' }}>
                <span className="font-bold text-[13.4px] text-white">eC</span>
              </div>
              <span className="font-bold text-[18px] text-[#EBF3FF]">eChipTokens</span>
              <div className="px-1.5 py-0.5 rounded-full bg-[rgba(77,163,255,0.15)] border border-[rgba(77,163,255,0.2)] ml-1">
                <span className="font-semibold text-[10px] leading-[15px] text-[#4DA3FF] tracking-wider uppercase">BETA</span>
              </div>
            </div>
            <p className="text-[14px] leading-[20px] text-[#88A0BF] max-w-[274px]">
              The global gaming finance layer — wallets, provably fair gaming, and seamless crypto payments.
            </p>
            
            <div className="flex items-center gap-2 mt-1">
              <a href="#" className="w-8 h-8 rounded-[14px] border border-[#88A0BF] flex items-center justify-center text-[#88A0BF] hover:bg-[#88A0BF] hover:text-[#0E1625] transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-[14px] border border-[#88A0BF] flex items-center justify-center text-[#88A0BF] hover:bg-[#88A0BF] hover:text-[#0E1625] transition-colors">
                <Send className="w-4 h-4 ml-[-2px]" />
              </a>
              <a href="#" className="w-8 h-8 rounded-[14px] border border-[#88A0BF] flex items-center justify-center text-[#88A0BF] hover:bg-[#88A0BF] hover:text-[#0E1625] transition-colors">
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-[14px] border border-[#88A0BF] flex items-center justify-center text-[#88A0BF] hover:bg-[#88A0BF] hover:text-[#0E1625] transition-colors">
                <Briefcase className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-[14px] border border-[#88A0BF] flex items-center justify-center text-[#88A0BF] hover:bg-[#88A0BF] hover:text-[#0E1625] transition-colors">
                <Code className="w-4 h-4" />
              </a>
            </div>
            <div className="text-[12px] leading-[16px] text-[#88A0BF] mt-2">
              © 2026 eChip Tokens Ltd. All rights reserved.
            </div>
          </div>

          {/* Column 2: Ecosystem */}
          <div className="flex flex-col gap-4 lg:pl-10">
            <h4 className="text-[12px] font-medium text-[#88A0BF] tracking-[1.2px] uppercase">Ecosystem</h4>
            <div className="flex flex-col gap-2.5">
              <Link to="/token" className="text-[14px] leading-[20px] text-[#B7C7DC] hover:text-white transition-colors">eChip Token</Link>
              <Link to="/wallet" className="text-[14px] leading-[20px] text-[#B7C7DC] hover:text-white transition-colors">Wallet</Link>
              <Link to="/gaming" className="text-[14px] leading-[20px] text-[#B7C7DC] hover:text-white transition-colors">Gaming Platform</Link>
              <Link to="/payments" className="text-[14px] leading-[20px] text-[#B7C7DC] hover:text-white transition-colors">Payments</Link>
              <Link to="/staking" className="text-[14px] leading-[20px] text-[#B7C7DC] hover:text-white transition-colors">Staking</Link>
            </div>
          </div>

          {/* Column 3: Company */}
          <div className="flex flex-col gap-4 lg:pl-10">
            <h4 className="text-[12px] font-medium text-[#88A0BF] tracking-[1.2px] uppercase">Company</h4>
            <div className="flex flex-col gap-2.5">
              <Link to="/blog" className="text-[14px] leading-[20px] text-[#B7C7DC] hover:text-white transition-colors">Blog</Link>
              <div className="flex items-center gap-2">
                <Link to="/careers" className="text-[14px] leading-[20px] text-[#B7C7DC] hover:text-white transition-colors">Careers</Link>
                <div className="px-1.5 py-0.5 rounded-full bg-[rgba(77,163,255,0.1)] border border-[rgba(77,163,255,0.2)]">
                  <span className="font-normal text-[10px] leading-[20px] text-[#4DA3FF]">Soon</span>
                </div>
              </div>
              <Link to="/contact" className="text-[14px] leading-[20px] text-[#B7C7DC] hover:text-white transition-colors">Contact</Link>
            </div>
          </div>

          {/* Column 4: Legal */}
          <div className="flex flex-col gap-4 lg:pl-10">
            <h4 className="text-[12px] font-medium text-[#88A0BF] tracking-[1.2px] uppercase">Legal</h4>
            <div className="flex flex-col gap-2.5">
              <Link to="/terms" className="text-[14px] leading-[20px] text-[#B7C7DC] hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/privacy" className="text-[14px] leading-[20px] text-[#B7C7DC] hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/aml" className="text-[14px] leading-[20px] text-[#B7C7DC] hover:text-white transition-colors">AML Policy</Link>
              <Link to="/kyc" className="text-[14px] leading-[20px] text-[#B7C7DC] hover:text-white transition-colors">KYC Policy</Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="w-full border-t border-[rgba(255,255,255,0.09)] py-4 px-8">
          <div className="w-full max-w-[1280px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-[12px] text-[#88A0BF]">
            <span>Regulated under FCA and FinCEN. eChip Tokens Ltd.</span>
            <span>Built on TRON · Powered by eChip</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
