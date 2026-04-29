import { Terminal, Copy, Server, Zap, Shield } from "lucide-react";

export default function ApiDocs() {
  const codeSnippet = `curl -X POST https://api.echip.network/v1/payments/create \\
  -H "Authorization: Bearer sk_test_12345" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": "100.00",
    "currency": "USDC",
    "chain": "arbitrum",
    "webhook_url": "https://your-domain.com/webhook"
  }'`;

  return (
    <div className="w-full min-h-screen bg-[#0E1625] pt-24 pb-32">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#131D2F] border border-[rgba(255,255,255,0.05)] text-[#4DA3FF] text-sm font-bold tracking-wide uppercase mb-6 shadow-xl">
            <Terminal className="w-4 h-4" /> eChip API v2.0
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
            Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DA3FF] to-[#A581DF]">Documentation</span>
          </h1>
          <p className="text-lg text-[#88A0BF] leading-relaxed max-w-[600px]">
            Integrate enterprise-grade web3 payments into your platform in minutes. Our REST API is designed for speed, security, and developer ergonomics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Content */}
          <div className="lg:col-span-2 flex flex-col gap-8 animate-in slide-in-from-bottom-12 duration-700 fade-in delay-100">
            
            {/* Quick Start Card */}
            <div className="p-8 rounded-[32px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)]">
              <h2 className="text-2xl font-bold text-white mb-4">Quick Start: Create a Payment</h2>
              <p className="text-[#88A0BF] mb-6">
                Generate a payment intent to accept ERC-20 tokens on supported layer-2 networks. The API will return a session URL where the user can connect their wallet and sign the transaction.
              </p>
              
              <div className="rounded-xl overflow-hidden bg-[#0A101C] border border-[rgba(255,255,255,0.1)] relative group">
                <div className="flex items-center justify-between px-4 py-3 border-b border-[rgba(255,255,255,0.05)] bg-[#131D2F]">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs text-[#88A0BF] font-mono">bash</span>
                </div>
                <div className="p-6 overflow-x-auto relative">
                  <pre className="text-sm font-mono text-[#EBF3FF]">
                    <code>{codeSnippet}</code>
                  </pre>
                  <button className="absolute top-4 right-4 p-2 rounded-lg bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] text-[#88A0BF] hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Endpoints Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { method: "GET", path: "/v1/payments/{id}", desc: "Retrieve payment status" },
                { method: "POST", path: "/v1/payouts", desc: "Execute programmatic payout" },
                { method: "GET", path: "/v1/balances", desc: "Get merchant wallet balances" },
                { method: "POST", path: "/v1/webhooks", desc: "Configure event listeners" },
              ].map((ep, i) => (
                <div key={i} className="p-6 rounded-2xl bg-[#131D2F]/30 border border-[rgba(255,255,255,0.02)] hover:border-[rgba(255,255,255,0.1)] transition-colors cursor-pointer">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`text-[11px] font-bold px-2 py-1 rounded bg-[#4DA3FF]/10 ${ep.method === 'POST' ? 'text-[#10B981]' : 'text-[#4DA3FF]'}`}>
                      {ep.method}
                    </span>
                    <code className="text-sm text-white font-mono">{ep.path}</code>
                  </div>
                  <p className="text-xs text-[#88A0BF]">{ep.desc}</p>
                </div>
              ))}
            </div>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-6 animate-in slide-in-from-right-12 duration-700 fade-in delay-200">
            <div className="p-8 rounded-[32px] bg-gradient-to-b from-[#131D2F] to-[#0A101C] border border-[#4DA3FF]/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#4DA3FF]/10 blur-[50px] rounded-full" />
              <h3 className="text-xl font-bold text-white mb-6">API Features</h3>
              <ul className="space-y-5">
                <li className="flex gap-4">
                  <Zap className="w-6 h-6 text-[#10B981] shrink-0" />
                  <div>
                    <strong className="text-white block mb-1">Sub-second Latency</strong>
                    <p className="text-sm text-[#88A0BF]">Globally distributed edge endpoints for immediate routing.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Server className="w-6 h-6 text-[#4DA3FF] shrink-0" />
                  <div>
                    <strong className="text-white block mb-1">Webhooks</strong>
                    <p className="text-sm text-[#88A0BF]">Real-time block confirmations sent directly to your server.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Shield className="w-6 h-6 text-[#A581DF] shrink-0" />
                  <div>
                    <strong className="text-white block mb-1">Idempotency</strong>
                    <p className="text-sm text-[#88A0BF]">Built-in safeguards against duplicate charges on retries.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Authentication Flow & Status Codes */}
        <div className="mt-32 w-full grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Auth Flow */}
          <div className="p-8 rounded-[32px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)]">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-[#10B981]/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#10B981]" />
              </div>
              <h2 className="text-2xl font-bold text-white">Authentication Flow</h2>
            </div>
            
            <div className="flex flex-col gap-6">
              {[
                { title: "1. Generate API Keys", desc: "Create a pair of public/secret keys from your eChip developer dashboard." },
                { title: "2. Sign Payload", desc: "Use your secret key to compute an HMAC-SHA256 signature of the request body." },
                { title: "3. Attach Headers", desc: "Include the signature in the 'X-eChip-Signature' HTTP header." },
              ].map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-[#4DA3FF] shadow-[0_0_15px_rgba(77,163,255,0.5)] z-10" />
                    {i !== 2 && <div className="w-0.5 h-full bg-[rgba(255,255,255,0.1)] -my-1" />}
                  </div>
                  <div className="pb-6">
                    <h4 className="text-white font-bold mb-1">{step.title}</h4>
                    <p className="text-sm text-[#88A0BF]">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Status Codes */}
          <div className="p-8 rounded-[32px] bg-[#131D2F]/50 border border-[rgba(255,255,255,0.05)]">
            <h2 className="text-2xl font-bold text-white mb-8">Status Codes</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[rgba(255,255,255,0.05)]">
                    <th className="py-3 px-4 text-[#88A0BF] font-medium text-sm">Code</th>
                    <th className="py-3 px-4 text-[#88A0BF] font-medium text-sm">Meaning</th>
                    <th className="py-3 px-4 text-[#88A0BF] font-medium text-sm">Description</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-[rgba(255,255,255,0.02)] hover:bg-[#131D2F] transition-colors">
                    <td className="py-4 px-4 font-mono text-[#10B981]">200</td>
                    <td className="py-4 px-4 text-white font-medium">OK</td>
                    <td className="py-4 px-4 text-[#88A0BF]">Request was successful.</td>
                  </tr>
                  <tr className="border-b border-[rgba(255,255,255,0.02)] hover:bg-[#131D2F] transition-colors">
                    <td className="py-4 px-4 font-mono text-yellow-500">400</td>
                    <td className="py-4 px-4 text-white font-medium">Bad Request</td>
                    <td className="py-4 px-4 text-[#88A0BF]">Missing parameters or invalid payload.</td>
                  </tr>
                  <tr className="border-b border-[rgba(255,255,255,0.02)] hover:bg-[#131D2F] transition-colors">
                    <td className="py-4 px-4 font-mono text-red-500">401</td>
                    <td className="py-4 px-4 text-white font-medium">Unauthorized</td>
                    <td className="py-4 px-4 text-[#88A0BF]">Invalid or missing API key signature.</td>
                  </tr>
                  <tr className="hover:bg-[#131D2F] transition-colors">
                    <td className="py-4 px-4 font-mono text-red-500">429</td>
                    <td className="py-4 px-4 text-white font-medium">Rate Limited</td>
                    <td className="py-4 px-4 text-[#88A0BF]">Too many requests hitting the endpoint.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
