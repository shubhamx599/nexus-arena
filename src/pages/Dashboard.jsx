import React from 'react';
import { motion } from 'framer-motion';
import { Navigate } from 'react-router-dom';

const Dashboard = () => {
  // Simple auth check for now
  const userStr = localStorage.getItem('user');
  if (!userStr) {
    return <Navigate to="/signin" replace />;
  }
  
  const user = JSON.parse(userStr);

  return (
    <div className="pt-32 pb-20 container min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-3xl md:text-5xl font-orbitron font-bold mb-4">
          WELCOME BACK, <span className="text-gradient uppercase">{user.name}</span>
        </h1>
        <p className="text-gray-400 font-sans mb-10">
          This is your personal Nexus Arena dashboard. More features coming soon!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="gaming-card p-6 bg-darker/50 border border-primary/20 rounded-xl">
            <h3 className="text-xl font-orbitron font-bold text-primary mb-2">GAMES PLAYED</h3>
            <p className="text-4xl font-bold font-sans">0</p>
          </div>
          <div className="gaming-card p-6 bg-darker/50 border border-primary/20 rounded-xl">
            <h3 className="text-xl font-orbitron font-bold text-secondary mb-2">WIN RATE</h3>
            <p className="text-4xl font-bold font-sans">0%</p>
          </div>
          <div className="gaming-card p-6 bg-darker/50 border border-primary/20 rounded-xl">
            <h3 className="text-xl font-orbitron font-bold text-accent mb-2">RANK</h3>
            <p className="text-4xl font-bold font-sans">Unranked</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
