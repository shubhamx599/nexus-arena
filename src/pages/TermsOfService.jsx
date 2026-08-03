// src/pages/TermsOfService.jsx
import React from 'react';
import { motion } from 'framer-motion';

const TermsOfService = () => {
  return (
    <div className="bg-darker text-white min-h-screen pt-24 pb-12">
      <div className="container max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-black text-gradient font-orbitron mb-6">
            TERMS OF SERVICE
          </h1>
          <p className="text-light/60 font-montserrat text-sm mb-12">Last Updated: August 2026</p>

          <div className="space-y-8 font-montserrat text-light/80 leading-relaxed bg-glass p-8 rounded-2xl border border-white/5">
            <section>
              <h2 className="text-2xl font-bold font-orbitron text-white mb-4">1. Acceptance of Terms</h2>
              <p>
                By creating an account, accessing, or using the Nexus Arena platform, you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions, you must not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-orbitron text-white mb-4">2. Eligibility</h2>
              <p>
                You must be at least 13 years old to use Nexus Arena. If you are under the age of majority in your jurisdiction, you must have permission from a parent or legal guardian to participate in real-money tournaments.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-orbitron text-white mb-4">3. Competitive Integrity & Fair Play</h2>
              <p className="mb-4">Nexus Arena maintains a zero-tolerance policy for cheating. By participating in matches, you agree that you will not:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use aimbots, wallhacks, macros, or any third-party software that provides an unfair advantage.</li>
                <li>Engage in stream sniping, account sharing, boosting, or match-fixing.</li>
                <li>Exploit game bugs or glitches intentionally.</li>
              </ul>
              <p className="mt-4 text-red-400">Violation of these rules will result in immediate forfeiture of any pending prize money and a permanent ban from the platform.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-orbitron text-white mb-4">4. Tournament Winnings & Payouts</h2>
              <p>
                All tournament entry fees and prize pools are final. Winnings are credited to your Nexus Wallet within 24 hours of tournament completion. Withdrawals are subject to verification and may take 1-3 business days. Nexus Arena reserves the right to withhold payouts if suspicious activity is detected.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-orbitron text-white mb-4">5. User Conduct</h2>
              <p>
                Toxic behavior, harassment, hate speech, and threats against other players or Nexus Arena staff will not be tolerated and may result in account suspension or termination.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TermsOfService;
