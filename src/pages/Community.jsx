// src/pages/Community.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Community = () => {
  return (
    <div className="bg-darker text-white min-h-screen pt-24 pb-12">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container relative z-10 max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-black text-gradient font-orbitron mb-6 uppercase">
            Nexus Arena Community
          </h1>
          <p className="text-light/70 font-montserrat text-lg max-w-2xl mx-auto">
            Connect with millions of gamers worldwide. Join teams, discuss strategies, and participate in exclusive community events.
          </p>
        </motion.div>

        {/* Discord Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-indigo-900/40 border border-indigo-500/30 rounded-2xl p-8 md:p-12 mb-16 flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-md relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="md:w-2/3 relative z-10 text-center md:text-left">
            <h2 className="text-3xl font-bold font-orbitron mb-4 text-white">Join Our Official Discord</h2>
            <p className="text-indigo-200 font-montserrat mb-6">
              Get instant updates, find teammates, participate in giveaways, and chat directly with the Nexus Arena developers. Over 100,000 active members waiting for you!
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <span className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-lg text-sm font-montserrat text-indigo-300">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> 12,402 Online
              </span>
              <span className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-lg text-sm font-montserrat text-indigo-300">
                <span className="w-2 h-2 rounded-full bg-gray-400"></span> 145,901 Members
              </span>
            </div>
          </div>
          
          <div className="md:w-1/3 relative z-10 flex justify-center">
            <button 
              onClick={(e) => e.preventDefault()}
              className="px-8 py-4 bg-indigo-500 hover:bg-indigo-400 text-white font-bold rounded-xl font-orbitron text-lg transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:scale-105 active:scale-95 flex items-center gap-3 cursor-pointer"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>
              JOIN DISCORD
            </button>
          </div>
        </motion.div>

        {/* Forums & Discussions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-glass rounded-2xl p-8 border border-white/5"
          >
            <h3 className="text-2xl font-bold font-orbitron mb-6 text-white flex items-center gap-3">
              <span className="text-primary">🔥</span> Hot Discussions
            </h3>
            <div className="space-y-4">
              {[
                { title: "Meta shift in the upcoming Season 4 patch?", replies: 342, time: "2h ago" },
                { title: "Looking for a Duo partner (Diamond+)", replies: 15, time: "4h ago" },
                { title: "Tournament highlights thread - post your best clips!", replies: 89, time: "1d ago" },
                { title: "Feedback on the new anti-cheat update", replies: 512, time: "2d ago" }
              ].map((topic, i) => (
                <div key={i} className="group cursor-pointer border-b border-white/5 pb-4 last:border-0 last:pb-0">
                  <h4 className="font-montserrat font-semibold group-hover:text-primary transition-colors text-white mb-1">{topic.title}</h4>
                  <div className="flex justify-between items-center text-xs text-light/50 font-montserrat">
                    <span>{topic.replies} replies</span>
                    <span>{topic.time}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-orbitron font-bold text-sm transition-colors border border-white/10 cursor-pointer">
              GO TO FORUMS
            </button>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-glass rounded-2xl p-8 border border-white/5"
          >
            <h3 className="text-2xl font-bold font-orbitron mb-6 text-white flex items-center gap-3">
              <span className="text-secondary">📅</span> Community Events
            </h3>
            <div className="space-y-4">
              {[
                { title: "Developer AMA", date: "Friday, 8PM EST", type: "Discord Stage" },
                { title: "Community Showmatch", date: "Saturday, 2PM EST", type: "Live Stream" },
                { title: "Fan Art Contest Deadline", date: "Next Monday", type: "Contest" },
              ].map((event, i) => (
                <div key={i} className="flex items-center gap-4 bg-black/20 p-4 rounded-xl border border-white/5 hover:border-secondary/30 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary font-bold font-orbitron group-hover:bg-secondary group-hover:text-darker transition-colors">
                    {event.date.split(',')[0].substring(0, 3)}
                  </div>
                  <div>
                    <h4 className="font-montserrat font-bold text-white mb-1">{event.title}</h4>
                    <div className="text-xs text-light/60 font-montserrat flex gap-2">
                      <span className="text-secondary">{event.type}</span> • <span>{event.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Community;
