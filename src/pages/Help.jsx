// src/pages/Help.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "How do I join a tournament?",
    answer: "Navigate to the Tournaments page, select an active tournament that matches your skill level and game preference, and click the 'Register Now' button. Make sure you have enough credits if there is an entry fee."
  },
  {
    question: "What is the Nexus Arena anti-cheat policy?",
    answer: "We use a proprietary military-grade anti-cheat system. Any player caught using third-party software to gain an unfair advantage will face an immediate and permanent ban from the platform."
  },
  {
    question: "How do I withdraw my winnings?",
    answer: "Go to your Account Dashboard, select 'Wallet', and click on 'Withdraw'. You can withdraw your funds via PayPal, Crypto, or direct bank transfer. Processing usually takes 1-3 business days."
  },
  {
    question: "Can I stream my tournament matches?",
    answer: "Yes! We highly encourage players to stream their matches. You can link your Twitch or YouTube account in your profile settings, and your stream will be featured on our Streamers page."
  },
  {
    question: "How is my skill rating calculated?",
    answer: "Your skill rating (ELO) is calculated based on your performance in ranked matches and tournaments. Beating higher-ranked players yields more points than beating lower-ranked ones."
  }
];

const Help = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-darker text-white min-h-screen pt-24 pb-12">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container relative z-10 max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-black text-gradient font-orbitron mb-6">
            HELP CENTER
          </h1>
          <p className="text-light/70 font-montserrat text-lg">
            How can we help you dominate today?
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-light/50" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
            <input 
              type="text" 
              placeholder="Search for articles, guides, or FAQs..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-glass border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-light/50 focus:outline-none focus:border-primary/50 transition-colors font-montserrat"
            />
          </div>
        </motion.div>

        {/* FAQs */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold font-orbitron mb-6 text-white">Frequently Asked Questions</h2>
          
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-glass border border-white/5 rounded-xl overflow-hidden transition-all duration-300 hover:border-primary/30"
              >
                <button 
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-6 py-4 flex justify-between items-center focus:outline-none cursor-pointer"
                >
                  <span className="font-bold font-montserrat text-lg">{faq.question}</span>
                  <span className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-4 text-light/70 font-montserrat"
                    >
                      <div className="pt-2 border-t border-white/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-glass rounded-xl border border-white/5">
              <p className="text-light/60 font-montserrat">No articles found for "{searchQuery}". Please try another search term.</p>
            </div>
          )}
        </motion.div>

        {/* Contact Support CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center bg-glass p-8 rounded-2xl border border-primary/20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
          <h3 className="text-2xl font-bold font-orbitron mb-4">Still need help?</h3>
          <p className="text-light/70 font-montserrat mb-6 max-w-lg mx-auto">
            Our support team is available 24/7 to assist you with any issues not covered in the FAQ.
          </p>
          <a href="/contact" className="inline-block px-8 py-3 bg-linear-to-r from-primary to-secondary text-darker font-bold rounded-xl font-orbitron hover:scale-105 transition-transform shadow-lg cursor-pointer">
            CONTACT SUPPORT
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Help;
