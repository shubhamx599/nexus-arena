import React from 'react';
import { motion } from 'framer-motion';
import { Navigate } from 'react-router-dom';

const Profile = () => {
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
        className="max-w-2xl mx-auto gaming-card p-1"
      >
        <div className="bg-darker/90 backdrop-blur-3xl p-8 md:p-12 rounded-xl relative overflow-hidden">
          {/* Inner Glow Border */}
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary to-transparent opacity-50"></div>
          
          <h1 className="text-3xl font-orbitron font-bold mb-8 text-gradient">MY PROFILE</h1>
          
          <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
            <img 
              src={user.avatarUrl} 
              alt="Avatar" 
              className="w-32 h-32 rounded-full border-2 border-primary/50 shadow-[0_0_20px_rgba(0,255,170,0.3)]"
            />
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold font-orbitron mb-1">{user.name}</h2>
              <p className="text-gray-400 font-sans mb-3">{user.email}</p>
              <span className="px-3 py-1 bg-primary/10 border border-primary/30 text-primary rounded-full text-xs font-bold uppercase tracking-wider">
                {user.role || 'Gamer'}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-dark/50 p-4 rounded-lg border border-white/5">
              <p className="text-sm text-gray-500 mb-1">Account ID</p>
              <p className="font-mono text-gray-300">{user.id || user._id || 'N/A'}</p>
            </div>
            {/* Add more profile settings here later */}
            <div className="bg-dark/50 p-4 rounded-lg border border-white/5 flex justify-between items-center">
              <div>
                <p className="font-bold">Two-Factor Authentication</p>
                <p className="text-sm text-gray-500">Secure your account with 2FA.</p>
              </div>
              <button className="px-4 py-2 bg-darker border border-gray-600 rounded-lg hover:border-primary hover:text-primary transition-colors text-sm">
                ENABLE
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
