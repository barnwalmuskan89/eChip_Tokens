import ComplianceLayout from "../../layout/ComplianceLayout";

export default function PrivacyPolicy() {
  return (
    <ComplianceLayout title="Privacy Policy" lastUpdated="February 10, 2026">
      <p>
        Your privacy is paramount. This Privacy Policy outlines how eChip collects, uses, and protects your personal data in the era of decentralized finance.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">Data Collection</h3>
      <p>
        We collect minimal personal data. For Tier 1 users, we only collect public wallet addresses and on-chain transaction metadata. For higher tiers, data is processed through our SOC2-compliant third-party identity providers.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">Zero-Knowledge Architecture</h3>
      <p>
        Whenever possible, we utilize zero-knowledge proofs to verify your eligibility (e.g., age, location) without actually storing the underlying data on our servers. Your identity remains cryptographically yours.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">Cookies and Analytics</h3>
      <p>
        We use privacy-preserving analytics (without IP tracking) to understand platform usage. We do not sell your data to third-party advertisers. Period.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">Data Retention Policies</h3>
      <p>
        We retain your personal information only for as long as is necessary for the purposes set out in this Privacy Policy. Identity documents and KYC data are retained for a minimum of five (5) years to comply with international Anti-Money Laundering (AML) regulations, even after account closure.
      </p>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">Third-Party Data Sharing</h3>
      <p>
        We do not sell your personal data. We may share necessary information with trusted third-party service providers (such as Sumsub or Jumio for KYC processing) strictly for the purpose of operating the platform. All third-party providers are bound by strict confidentiality and data protection agreements.
      </p>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">Your Rights (GDPR & CCPA)</h3>
      <p>
        Depending on your jurisdiction, you may have the right to access, correct, delete, or restrict the processing of your personal data. You can exercise these rights by submitting a formal request to our Data Protection Officer (DPO) via our support channels. Please note that blockchain transactions are immutable and cannot be deleted.
      </p>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">Security Measures</h3>
      <p>
        We employ industry-standard security measures including end-to-end encryption, multi-factor authentication (MFA), and secure cold-storage solutions to protect your data. However, no method of transmission over the Internet or electronic storage is 100% secure.
      </p>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">International Data Transfers</h3>
      <p>
        Your information may be transferred to and maintained on computers located outside of your state, province, or country where data protection laws may differ. By using our platform, you consent to this transfer.
      </p>
    </ComplianceLayout>
  );
}
