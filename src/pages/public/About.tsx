import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";

export default function About() {
  return (
    <div className="flex flex-col items-center w-full">
      <section className="relative w-full max-w-7xl px-6 py-24 md:py-32 flex flex-col items-center text-center">
        <div className="absolute top-1/4 left-1/4 h-[400px] w-[400px] rounded-full bg-[var(--primary)]/10 blur-[80px] -z-10" />
        
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[var(--text)] mb-6">
          About <span className="text-gradient">eChip</span>
        </h1>
        <p className="text-lg md:text-xl text-[var(--text-soft)] max-w-3xl mb-12">
          We are building the future of global gaming finance. By merging institutional-grade compliance with the transparency of web3, we are creating a seamless ecosystem for players and operators alike.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mt-8">
          <div className="surface p-8 rounded-[var(--radius-2xl)] text-left">
            <h3 className="text-xl font-semibold text-[var(--primary)] mb-3">Our Mission</h3>
            <p className="text-[var(--text-muted)] leading-relaxed">
              To provide a safe, regulated, and provably fair platform that bridges the gap between traditional gaming and decentralized finance.
            </p>
          </div>
          <div className="surface p-8 rounded-[var(--radius-2xl)] text-left">
            <h3 className="text-xl font-semibold text-[var(--secondary)] mb-3">Transparency First</h3>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Every bet, every transaction, and every payout is verifiable on-chain. We believe trust is earned through mathematics, not just promises.
            </p>
          </div>
          <div className="surface p-8 rounded-[var(--radius-2xl)] text-left">
            <h3 className="text-xl font-semibold text-[var(--success)] mb-3">Global Access</h3>
            <p className="text-[var(--text-muted)] leading-relaxed">
              With support for over 62 countries and robust fiat on-ramps, we ensure that anyone, anywhere can participate in the eChip ecosystem.
            </p>
          </div>
        </div>

        <div className="mt-20">
          <Link to="/app">
            <Button size="lg" className="h-14 px-8 text-base bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] border-0">
              Join the Ecosystem
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
