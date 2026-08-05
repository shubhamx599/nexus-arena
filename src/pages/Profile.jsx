import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Navigate, Link } from 'react-router-dom';
import { 
  RiDiscordLine, 
  RiTwitchLine, 
  RiTwitterXLine,
  RiCalendarLine,
  RiShieldCheckLine,
  RiIdCardLine,
  RiSettings3Line
} from '@remixicon/react';

const Profile = () => {
  const userStr = localStorage.getItem('user');
  if (!userStr) {
    return <Navigate to="/signin" replace />;
  }

  const [user, setUser] = useState(JSON.parse(userStr));

  // Fetch fresh data from DB on mount
  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;
      try {
        const res = await fetch('http://localhost:5000/api/user/me', {
          headers: { 'x-auth-token': token }
        });
        const data = await res.json();
        if (data.success) {
          setUser(data.user);
          localStorage.setItem('user', JSON.stringify(data.user));
        }
      } catch (err) {
        console.error('Failed to fetch user:', err);
      }
    };
    fetchUser();
  }, []);

  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Unknown';

  const socials = user.socialLinks || { discord: '', twitch: '', twitter: '' };
  const hasSocials = socials.discord || socials.twitch || socials.twitter;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="pt-32 pb-20 container min-h-screen">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-3xl mx-auto space-y-6"
      >
        {/* Page Header */}
        <motion.div variants={itemVariants} className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-orbitron font-bold mb-2 text-gradient">MY PROFILE</h1>
            <p className="text-gray-400 font-sans">Your identity in the arena</p>
          </div>
          <Link 
            to="/settings" 
            className="flex items-center gap-2 px-4 py-2 bg-darker border border-primary/20 rounded-xl hover:border-primary/50 hover:text-primary transition-all text-gray-400 text-sm font-orbitron"
          >
            <RiSettings3Line className="w-4 h-4" />
            <span className="hidden sm:inline">EDIT PROFILE</span>
          </Link>
        </motion.div>

        {/* ═══ Profile Header Card ═══ */}
        <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl">
          <div className="bg-darker/90 backdrop-blur-3xl p-6 md:p-8 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary to-transparent opacity-50"></div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <img
                  src={user.avatarUrl}
                  alt="Avatar"
                  className="w-28 h-28 rounded-full border-2 border-primary/50 shadow-[0_0_25px_rgba(0,255,170,0.3)]"
                />
                <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-darker"></div>
              </div>

              {/* User Info */}
              <div className="flex-grow w-full text-center md:text-left">
                <p className="font-orbitron text-2xl text-primary font-bold mb-1">{user.username || 'No Username'}</p>
                <h2 className="text-lg font-sans text-gray-300 mb-1">{user.name}</h2>
                <p className="text-gray-500 font-sans text-sm mb-4">{user.email}</p>

                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className="px-3 py-1 bg-primary/10 border border-primary/30 text-primary rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <RiShieldCheckLine className="w-3 h-3" /> {user.role || 'Gamer'}
                  </span>
                  <span className="px-3 py-1 bg-secondary/10 border border-secondary/30 text-secondary rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <RiCalendarLine className="w-3 h-3" /> {memberSince}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ═══ About Me ═══ */}
        <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl">
          <div className="bg-darker/90 backdrop-blur-3xl p-6 rounded-2xl">
            <h3 className="font-orbitron font-bold text-sm tracking-wider text-gray-400 mb-4">ABOUT ME</h3>
            <p className="text-gray-300 font-sans leading-relaxed">
              {user.bio || <span className="text-gray-600 italic">No bio set yet. Head to Settings to add one!</span>}
            </p>
          </div>
        </motion.div>

        {/* ═══ Social Links ═══ */}
        <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl">
          <div className="bg-darker/90 backdrop-blur-3xl p-6 rounded-2xl">
            <h3 className="font-orbitron font-bold text-sm tracking-wider text-gray-400 mb-4">SOCIAL LINKS</h3>
            {hasSocials ? (
              <div className="space-y-3">
                {[
                  { icon: <RiDiscordLine className="w-5 h-5 text-[#5865F2]" />, label: 'Discord', value: socials.discord },
                  { icon: <RiTwitchLine className="w-5 h-5 text-[#9146FF]" />, label: 'Twitch', value: socials.twitch },
                  { icon: <RiTwitterXLine className="w-5 h-5 text-white" />, label: 'X (Twitter)', value: socials.twitter },
                ].filter(s => s.value).map((s) => (
                  <div key={s.label} className="flex items-center gap-3 bg-dark/30 p-3 rounded-lg">
                    {s.icon}
                    <div>
                      <p className="text-xs text-gray-500">{s.label}</p>
                      <p className="text-sm font-sans text-gray-300">{s.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 italic font-sans">No social links added. Head to Settings to link your accounts!</p>
            )}
          </div>
        </motion.div>

        {/* ═══ Account Info ═══ */}
        <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl">
          <div className="bg-darker/90 backdrop-blur-3xl p-6 rounded-2xl">
            <h3 className="font-orbitron font-bold text-sm tracking-wider text-gray-400 mb-4">ACCOUNT INFO</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-dark/30 p-3 rounded-lg">
                <RiIdCardLine className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500">Account ID</p>
                  <p className="text-sm font-mono text-gray-300">{user.id || user._id || 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-dark/30 p-3 rounded-lg">
                <RiShieldCheckLine className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500">Role</p>
                  <p className="text-sm font-sans text-gray-300 uppercase font-bold">{user.role || 'Gamer'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-dark/30 p-3 rounded-lg">
                <RiCalendarLine className="w-5 h-5 text-secondary flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500">Member Since</p>
                  <p className="text-sm font-sans text-gray-300">{memberSince}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default Profile;
