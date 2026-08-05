import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  RiUserLine, 
  RiDashboardLine, 
  RiSettings3Line, 
  RiLogoutBoxLine 
} from '@remixicon/react';

const ProfileDropdown = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative z-50" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 hover:scale-105 transition-transform rounded-full focus:outline-hidden"
      >
        <div className="relative">
          <img 
            src={user.avatarUrl} 
            alt="Avatar" 
            className={`w-10 h-10 rounded-full border-2 transition-colors ${isOpen ? 'border-primary shadow-[0_0_10px_rgba(0,255,170,0.5)]' : 'border-primary/30'}`} 
          />
          {/* Online indicator */}
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-darker"></div>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-3 w-64 gaming-card p-0.5 rounded-xl origin-top-right"
          >
            <div className="bg-darker/95 backdrop-blur-xl rounded-xl border border-primary/20 overflow-hidden shadow-2xl">
              
              {/* User Info Header */}
              <div className="p-4 border-b border-gray-700/50 bg-dark/50">
                <p className="font-orbitron font-bold text-white truncate text-primary">{user.username || user.name}</p>
                <p className="text-xs text-gray-400 font-sans truncate mt-1">{user.email}</p>
              </div>

              {/* Links */}
              <div className="p-2 space-y-1">
                <Link 
                  to="/dashboard" 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary/10 rounded-lg transition-colors group"
                >
                  <RiDashboardLine className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
                  <span className="font-sans">Dashboard</span>
                </Link>
                
                <Link 
                  to={`/u/${user.username}`} 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary/10 rounded-lg transition-colors group"
                >
                  <RiUserLine className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
                  <span className="font-sans">My Profile</span>
                </Link>
                
                <Link 
                  to="/settings" 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary/10 rounded-lg transition-colors group"
                >
                  <RiSettings3Line className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
                  <span className="font-sans">Settings</span>
                </Link>
              </div>

              {/* Logout */}
              <div className="p-2 border-t border-gray-700/50">
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors group"
                >
                  <RiLogoutBoxLine className="w-4 h-4 group-hover:text-red-300 transition-colors" />
                  <span className="font-sans font-bold">Sign Out</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileDropdown;
