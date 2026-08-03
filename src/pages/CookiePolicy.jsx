// src/pages/CookiePolicy.jsx
import React from 'react';
import { motion } from 'framer-motion';

const CookiePolicy = () => {
  return (
    <div className="bg-darker text-white min-h-screen pt-24 pb-12">
      <div className="container max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-black text-gradient font-orbitron mb-6">
            COOKIE POLICY
          </h1>
          <p className="text-light/60 font-montserrat text-sm mb-12">Last Updated: August 2026</p>

          <div className="space-y-8 font-montserrat text-light/80 leading-relaxed bg-glass p-8 rounded-2xl border border-white/5">
            <section>
              <h2 className="text-2xl font-bold font-orbitron text-white mb-4">What Are Cookies?</h2>
              <p>
                Cookies are small text files that are stored on your computer or mobile device when you visit a website. They allow the website to recognize your device and remember if you have visited before, helping to provide a tailored gaming experience.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-orbitron text-white mb-4">How We Use Cookies</h2>
              <p className="mb-4">Nexus Arena uses cookies for the following purposes:</p>
              <ul className="list-disc pl-6 space-y-4">
                <li>
                  <strong className="text-white">Essential Cookies:</strong> These are required for the platform to function. They include cookies that enable you to log into secure areas, maintain your session during a tournament, and use the shopping cart for tournament entries.
                </li>
                <li>
                  <strong className="text-white">Performance & Analytics:</strong> These allow us to recognize and count the number of visitors and to see how visitors move around our platform. This helps us improve the way our website works, for example, by ensuring that gamers are finding tournaments easily.
                </li>
                <li>
                  <strong className="text-white">Functionality Cookies:</strong> These are used to recognize you when you return to our website. This enables us to personalize our content for you, greet you by name, and remember your preferences (e.g., your preferred game genres or region).
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-orbitron text-white mb-4">Managing Cookies</h2>
              <p>
                You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of the Nexus Arena platform (especially matchmaking and live tournament brackets) may become inaccessible or not function properly.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CookiePolicy;
