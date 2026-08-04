import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigate } from 'react-router-dom';
import { RiEdit2Line, RiCheckLine, RiCloseLine, RiLoader4Line } from '@remixicon/react';

const Profile = () => {
  // Simple auth check for now
  const userStr = localStorage.getItem('user');
  if (!userStr) {
    return <Navigate to="/signin" replace />;
  }
  
  const initialUser = JSON.parse(userStr);
  
  const [user, setUser] = useState(initialUser);
  const [isEditing, setIsEditing] = useState(false);
  const [newUsername, setNewUsername] = useState(initialUser.username || '');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = async () => {
    if (newUsername.trim() === '') {
      setError('Username cannot be empty');
      return;
    }
    
    if (newUsername === user.username) {
      setIsEditing(false);
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify({ username: newUsername })
      });

      const data = await res.json();
      
      if (data.success) {
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        // Notify other components (like Navbar) of the change
        window.dispatchEvent(new Event('storage'));
        
        setIsEditing(false);
        setSuccessMsg('Username updated successfully!');
        setTimeout(() => setSuccessMsg(''), 3000);
      } else {
        setError(data.message || 'Failed to update username');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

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
          
          {successMsg && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-green-500/10 border border-green-500/30 text-green-400 p-4 rounded-lg mb-6 text-sm font-sans"
            >
              {successMsg}
            </motion.div>
          )}
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10 border-b border-gray-700/50 pb-8">
            <img 
              src={user.avatarUrl} 
              alt="Avatar" 
              className="w-32 h-32 rounded-full border-2 border-primary/50 shadow-[0_0_20px_rgba(0,255,170,0.3)]"
            />
            <div className="flex-grow w-full">
              <h2 className="text-2xl font-bold font-sans mb-1">{user.name}</h2>
              <p className="text-gray-400 font-sans mb-4 text-sm">{user.email}</p>
              
              <div className="bg-dark/50 p-4 rounded-lg border border-white/5 relative">
                <p className="text-xs text-gray-500 mb-2 font-orbitron tracking-wider">GAMER TAG</p>
                
                {isEditing ? (
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        className="flex-grow bg-darker border border-primary/50 rounded-lg px-3 py-2 text-white font-orbitron focus:outline-hidden focus:border-primary focus:shadow-[0_0_10px_rgba(0,255,170,0.3)] transition-all"
                        placeholder="Enter new username"
                        autoFocus
                      />
                      <button 
                        onClick={handleSave}
                        disabled={isLoading}
                        className="bg-primary/20 hover:bg-primary/30 text-primary p-2 rounded-lg transition-colors flex items-center justify-center min-w-[40px]"
                      >
                        {isLoading ? <RiLoader4Line className="animate-spin w-5 h-5" /> : <RiCheckLine className="w-5 h-5" />}
                      </button>
                      <button 
                        onClick={() => {
                          setIsEditing(false);
                          setNewUsername(user.username || '');
                          setError('');
                        }}
                        disabled={isLoading}
                        className="bg-red-500/10 hover:bg-red-500/20 text-red-400 p-2 rounded-lg transition-colors"
                      >
                        <RiCloseLine className="w-5 h-5" />
                      </button>
                    </div>
                    {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
                  </div>
                ) : (
                  <div className="flex justify-between items-center group">
                    <p className="font-orbitron text-xl text-primary font-bold">{user.username || 'Not set'}</p>
                    <button 
                      onClick={() => setIsEditing(true)}
                      className="text-gray-500 group-hover:text-primary transition-colors p-1"
                      title="Edit Username"
                    >
                      <RiEdit2Line className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-dark/50 p-4 rounded-lg border border-white/5 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500 mb-1">Account Role</p>
                <p className="font-bold text-gray-300 uppercase">{user.role || 'Gamer'}</p>
              </div>
            </div>
            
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
