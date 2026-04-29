import ComplianceLayout from "../../layout/ComplianceLayout";

export default function TermsOfService() {
  return (
    <ComplianceLayout title="Terms of Service" lastUpdated="January 01, 2026">
      <p>
        These Terms of Service ("Terms") govern your access to and use of the eChip platform, APIs, smart contracts, and associated web applications.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">Acceptance of Terms</h3>
      <p>
        By connecting your web3 wallet or creating an account, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the service.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">Smart Contract Interactions</h3>
      <p>
        eChip provides a non-custodial gateway interface. When you interact with our smart contracts, you acknowledge that blockchain transactions are irreversible. We are not responsible for funds lost due to user error, lost private keys, or compromised seed phrases.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">Prohibited Jurisdictions</h3>
      <p>
        Our services are entirely geofenced and IP-blocked for residents of specific prohibited jurisdictions in accordance with international gambling and financial laws. Attempting to bypass these restrictions via VPNs will result in immediate account termination.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">Intellectual Property Rights</h3>
      <p>
        The eChip platform, including but not limited to its source code, UI/UX designs, trademarks, and associated documentation, is the exclusive intellectual property of eChip Technologies Ltd. You are granted a limited, non-exclusive, non-transferable license to use the service in accordance with these Terms.
      </p>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">Limitation of Liability</h3>
      <p>
        To the maximum extent permitted by applicable law, eChip and its affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or digital assets resulting from your use of or inability to use the platform, smart contract vulnerabilities, or blockchain network congestion.
      </p>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">Dispute Resolution & Arbitration</h3>
      <p>
        Any disputes arising out of or relating to these Terms shall be resolved through binding arbitration in accordance with the rules of the International Chamber of Commerce (ICC). The seat of arbitration shall be determined by the eChip legal team. Class action lawsuits are strictly prohibited.
      </p>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">Tax Responsibilities</h3>
      <p>
        You are solely responsible for determining, collecting, reporting, and remitting any applicable taxes related to your use of the eChip platform. eChip does not provide tax advice and will not calculate or pay taxes on your behalf.
      </p>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">Account Termination Policies</h3>
      <p>
        eChip reserves the right to suspend, freeze, or terminate your access to the platform immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach these Terms, violate AML/KYC policies, or engage in fraudulent activity.
      </p>
    </ComplianceLayout>
  );
}
