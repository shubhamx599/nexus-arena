// src/pages/PrivacyPolicy.jsx
import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  return (
    <div className="bg-darker text-white min-h-screen pt-24 pb-12">
      <div className="container max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-black text-gradient font-orbitron mb-6">
            PRIVACY POLICY
          </h1>
          <p className="text-light/60 font-montserrat text-sm mb-12">Last Updated: August 2026</p>

          <div className="space-y-8 font-montserrat text-light/80 leading-relaxed bg-glass p-8 rounded-2xl border border-white/5">
            <section>
              <h2 className="text-2xl font-bold font-orbitron text-white mb-4">1. Information We Collect</h2>
              <p className="mb-4">
                At Nexus Arena, we collect information to provide better services to our users. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Account Information:</strong> Username, email address, password, and connected gaming accounts (e.g., Steam, Riot, Epic Games).</li>
                <li><strong>Gameplay Data:</strong> Match history, skill ratings, tournament participation, and in-game statistics.</li>
                <li><strong>Device Information:</strong> Hardware specifications, IP address, and browser type for security and anti-cheat purposes.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-orbitron text-white mb-4">2. How We Use Your Information</h2>
              <p className="mb-4">We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Facilitate matchmaking based on skill and region.</li>
                <li>Operate our proprietary anti-cheat system to maintain fair play.</li>
                <li>Process tournament entry fees and distribute prize pools.</li>
                <li>Communicate with you regarding updates, security alerts, and support messages.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-orbitron text-white mb-4">3. Data Security & Anti-Cheat</h2>
              <p>
                Security is paramount in competitive gaming. We implement industry-standard encryption to protect your personal and financial data. Our anti-cheat software runs locally on your machine during tournaments to detect unauthorized modifications. This software does not scan personal files outside of the game directories and active memory.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-orbitron text-white mb-4">4. Sharing of Information</h2>
              <p>
                We do not sell your personal data. We may share information with trusted third-party services for payment processing, hosting, and customer support, all of which are bound by strict confidentiality agreements. Public gameplay stats and match history are visible on your public profile by default.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
