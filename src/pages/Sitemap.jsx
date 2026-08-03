// src/pages/Sitemap.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Sitemap = () => {
  const linkGroups = [
    {
      title: "Main Navigation",
      links: [
        { name: "Home", url: "/" },
        { name: "Features", url: "/features" },
        { name: "Games", url: "/games" },
        { name: "Tournaments", url: "/tournaments" },
        { name: "Streamers", url: "/streamers" },
        { name: "Contact", url: "/contact" },
      ]
    },
    {
      title: "Support & Community",
      links: [
        { name: "Help Center", url: "/help" },
        { name: "Community", url: "/community" },
        { name: "System Status", url: "/status" },
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", url: "/privacy" },
        { name: "Terms of Service", url: "/terms" },
        { name: "Cookie Policy", url: "/cookies" },
        { name: "Sitemap", url: "/sitemap" },
      ]
    }
  ];

  return (
    <div className="bg-darker text-white min-h-screen pt-24 pb-12">
      <div className="container max-w-5xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-black text-gradient font-orbitron mb-6">
            SITEMAP
          </h1>
          <p className="text-light/60 font-montserrat text-lg">
            Navigate through all the pages of Nexus Arena.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {linkGroups.map((group, index) => (
            <div key={index} className="bg-glass p-8 rounded-2xl border border-white/5 h-full">
              <h2 className="text-2xl font-bold font-orbitron text-white mb-6 border-b border-white/10 pb-4">
                {group.title}
              </h2>
              <ul className="space-y-4">
                {group.links.map((link, idx) => (
                  <li key={idx}>
                    <Link 
                      to={link.url}
                      className="text-light/80 font-montserrat hover:text-primary transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-primary transition-colors"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Sitemap;
