import ComplianceLayout from "../../layout/ComplianceLayout";
import { CheckCircle2 } from "lucide-react";

export default function KYCPolicy() {
  return (
    <ComplianceLayout title="Know Your Customer (KYC) Policy" lastUpdated="March 22, 2026">
      <p>
        To maintain regulatory compliance across jurisdictions, eChip enforces a strict tiered KYC approach. We utilize zero-knowledge proofs (zk-SNARKs) where applicable to verify identity without storing sensitive plaintext data.
      </p>
      <h3 className="text-xl font-bold text-white mt-8 mb-4">Verification Tiers</h3>
      <ul className="space-y-4 not-prose">
        <li className="flex gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#EBF3FF] block mb-1">Tier 1: Basic (Web3 Native)</strong>
            Wallet signature verification and behavioral risk scoring. Allows up to $2,000 equivalent daily volume.
          </div>
        </li>
        <li className="flex gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#4DA3FF] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#EBF3FF] block mb-1">Tier 2: Standard</strong>
            Automated ID document verification via our global compliance partners. Unlocks $50,000 daily volume and fiat off-ramps.
          </div>
        </li>
        <li className="flex gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#A581DF] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#EBF3FF] block mb-1">Tier 3: Enhanced</strong>
            Full liveness checks, proof of address, and source of wealth declaration for VIP institutional limits.
          </div>
        </li>
      </ul>

      <h3 className="text-xl font-bold text-white mt-12 mb-4">Document Requirements</h3>
      <p className="mb-4">
        When submitting documents for Tier 2 or Tier 3 verification, please ensure they meet the following criteria:
      </p>
      <ul className="list-disc pl-6 space-y-2 mb-6">
        <li><strong>Identity Documents:</strong> Must be government-issued, unexpired, and clearly show your full name, date of birth, and photograph. Acceptable documents include Passports, National Identity Cards, and Driver's Licenses.</li>
        <li><strong>Proof of Address:</strong> Must be dated within the last three (3) months. Acceptable documents include utility bills, bank statements, or official government correspondence. PO Boxes are not accepted.</li>
      </ul>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">Corporate KYC (KYB)</h3>
      <p>
        Institutional clients, liquidity providers, and merchant partners must undergo Know Your Business (KYB) verification. This requires the submission of Certificates of Incorporation, Memorandums of Association, and the identification of all Ultimate Beneficial Owners (UBOs) holding more than 25% equity.
      </p>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">Liveness and Biometrics</h3>
      <p>
        To combat deepfakes and stolen identities, our Tier 3 verification process involves real-time biometric liveness checks. You will be required to record a short video or perform randomized facial movements using your device's camera. This data is processed securely and is never stored permanently.
      </p>

      <h3 className="text-xl font-bold text-white mt-8 mb-4">Account Restrictions</h3>
      <p>
        Failure to provide requested KYC documentation within the specified timeframe will result in immediate account restrictions. This may include the suspension of withdrawal privileges, freezing of smart contract interactions, and in extreme cases, forced closure of the account and return of funds to the originating wallet.
      </p>
    </ComplianceLayout>
  );
}
