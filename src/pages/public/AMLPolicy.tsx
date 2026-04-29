import ComplianceLayout from "../../layout/ComplianceLayout";

export default function AMLPolicy() {
  return (
    <ComplianceLayout title="Anti-Money Laundering (AML) Policy" lastUpdated="April 15, 2026">
      <p>
        eChip is committed to the highest standards of Anti-Money Laundering (AML) compliance and Counter-Terrorist Financing (CTF). Our platform utilizes advanced on-chain heuristics and AI-driven monitoring to prevent illicit activities.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">1. Transaction Monitoring</h3>
      <p>
        All blockchain transactions routed through the eChip Sentinel protocol are analyzed in real-time. We assign risk scores to wallets interacting with our smart contracts using aggregated data from leading blockchain forensic providers.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">2. Source of Funds</h3>
      <p>
        For high-volume players exceeding our Tier 3 deposit thresholds, automated smart-contract triggers will temporarily hold funds until adequate Source of Funds (SOF) cryptographic proofs or off-chain documentation is provided via our zero-knowledge compliance portal.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">3. Reporting and Sanctions</h3>
      <p>
        We strictly adhere to OFAC, UN, and EU sanction lists. Any wallet address flagged as associated with sanctioned entities, mixing services (e.g., Tornado Cash), or known exploiters will be automatically blacklisted at the protocol level.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">4. Prohibited Activities</h3>
      <ul className="list-disc pl-6 space-y-2 mb-6">
        <li>The use of mixing or tumbling services to obfuscate transaction history.</li>
        <li>Peer-to-peer trading of illegally obtained digital assets.</li>
        <li>Structuring deposits or withdrawals to evade reporting thresholds.</li>
        <li>Transacting with known darknet markets, ransomware groups, or sanctioned entities.</li>
      </ul>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">5. Risk Assessment Methodology</h3>
      <p>
        eChip employs a dynamic risk-scoring model that evaluates multiple variables including geographic location, transaction frequency, wallet age, and historical counterparty interactions. Accounts identified as "High Risk" are automatically subjected to Enhanced Due Diligence (EDD) protocols.
      </p>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">6. Record Keeping</h3>
      <p>
        In accordance with the Bank Secrecy Act (BSA) and FATF recommendations, all transactional records, identity verification documents, and correspondence related to compliance are securely retained for a minimum of five (5) years following the closure of an account or the date of the last transaction.
      </p>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">7. Ongoing Due Diligence (ODD)</h3>
      <p>
        Compliance is not a one-time event. We continuously monitor active accounts for unusual behavioral patterns. Users may be prompted to refresh their KYC documentation or provide updated Source of Wealth declarations if their transaction volumes significantly deviate from their historical baseline.
      </p>
    </ComplianceLayout>
  );
}
