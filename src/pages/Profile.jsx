import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Navigate } from 'react-router-dom';
import { 
  RiEdit2Line, 
  RiCheckLine, 
  RiCloseLine, 
  RiLoader4Line, 
  RiDiscordLine, 
  RiTwitchLine, 
  RiTwitterXLine,
  RiCalendarLine,
  RiShieldCheckLine,
  RiIdCardLine
} from '@remixicon/react';

const Profile = () => {
  const userStr = localStorage.getItem('user');
  if (!userStr) {
    return <Navigate to="/signin" replace />;
  }

  const initialUser = JSON.parse(userStr);

  const [user, setUser] = useState(initialUser);
  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [newUsername, setNewUsername] = useState(initialUser.username || '');
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [newBio, setNewBio] = useState(initialUser.bio || '');
  const [isEditingSocials, setIsEditingSocials] = useState(false);
  const [socials, setSocials] = useState(initialUser.socialLinks || { discord: '', twitch: '', twitter: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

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
          setNewUsername(data.user.username || '');
          setNewBio(data.user.bio || '');
          setSocials(data.user.socialLinks || { discord: '', twitch: '', twitter: '' });
          localStorage.setItem('user', JSON.stringify(data.user));
        }
      } catch (err) {
        console.error('Failed to fetch user:', err);
      }
    };
    fetchUser();
  }, []);

  const handleSave = async (fields) => {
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
        body: JSON.stringify(fields)
      });

      const data = await res.json();

      if (data.success) {
        setUser(data.user);
        setNewUsername(data.user.username || '');
        setNewBio(data.user.bio || '');
        setSocials(data.user.socialLinks || { discord: '', twitch: '', twitter: '' });
        localStorage.setItem('user', JSON.stringify(data.user));
        window.dispatchEvent(new Event('storage'));

        setIsEditingUsername(false);
        setIsEditingBio(false);
        setIsEditingSocials(false);
        setSuccessMsg('Profile updated successfully!');
        setTimeout(() => setSuccessMsg(''), 3000);
      } else {
        setError(data.message || 'Failed to update profile');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Unknown';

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
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl md:text-4xl font-orbitron font-bold mb-2 text-gradient">MY PROFILE</h1>
          <p className="text-gray-400 font-sans">Manage your identity in the arena</p>
        </motion.div>

        {/* Success Message */}
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-green-500/10 border border-green-500/30 text-green-400 p-4 rounded-xl text-sm font-sans"
          >
            {successMsg}
          </motion.div>
        )}

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl text-sm font-sans"
          >
            {error}
          </motion.div>
        )}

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
                <h2 className="text-2xl font-bold font-sans mb-1">{user.name}</h2>
                <p className="text-gray-400 font-sans text-sm mb-3">{user.email}</p>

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

        {/* ═══ Gamer Tag ═══ */}
        <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl">
          <div className="bg-darker/90 backdrop-blur-3xl p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-orbitron font-bold text-sm tracking-wider text-gray-400">GAMER TAG</h3>
              {!isEditingUsername && (
                <button onClick={() => setIsEditingUsername(true)} className="text-gray-500 hover:text-primary transition-colors p-1">
                  <RiEdit2Line className="w-4 h-4" />
                </button>
              )}
            </div>

            {isEditingUsername ? (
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
                    onClick={() => handleSave({ username: newUsername })}
                    disabled={isLoading}
                    className="bg-primary/20 hover:bg-primary/30 text-primary p-2 rounded-lg transition-colors min-w-[40px] flex items-center justify-center"
                  >
                    {isLoading ? <RiLoader4Line className="animate-spin w-5 h-5" /> : <RiCheckLine className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => { setIsEditingUsername(false); setNewUsername(user.username || ''); setError(''); }}
                    disabled={isLoading}
                    className="bg-red-500/10 hover:bg-red-500/20 text-red-400 p-2 rounded-lg transition-colors"
                  >
                    <RiCloseLine className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <p className="font-orbitron text-2xl text-primary font-bold">{user.username || 'Not set'}</p>
            )}
          </div>
        </motion.div>

        {/* ═══ Bio ═══ */}
        <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl">
          <div className="bg-darker/90 backdrop-blur-3xl p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-orbitron font-bold text-sm tracking-wider text-gray-400">ABOUT ME</h3>
              {!isEditingBio && (
                <button onClick={() => setIsEditingBio(true)} className="text-gray-500 hover:text-primary transition-colors p-1">
                  <RiEdit2Line className="w-4 h-4" />
                </button>
              )}
            </div>

            {isEditingBio ? (
              <div className="space-y-2">
                <textarea
                  value={newBio}
                  onChange={(e) => setNewBio(e.target.value.substring(0, 200))}
                  className="w-full bg-darker border border-primary/50 rounded-lg px-4 py-3 text-white font-sans focus:outline-hidden focus:border-primary focus:shadow-[0_0_10px_rgba(0,255,170,0.3)] transition-all resize-none h-24"
                  placeholder="Tell the arena about yourself..."
                  autoFocus
                />
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-sans ${newBio.length >= 180 ? 'text-accent' : 'text-gray-500'}`}>
                    {newBio.length}/200
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSave({ bio: newBio })}
                      disabled={isLoading}
                      className="px-4 py-1.5 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg transition-colors text-sm font-bold flex items-center gap-1"
                    >
                      {isLoading ? <RiLoader4Line className="animate-spin w-4 h-4" /> : <RiCheckLine className="w-4 h-4" />}
                      Save
                    </button>
                    <button
                      onClick={() => { setIsEditingBio(false); setNewBio(user.bio || ''); setError(''); }}
                      className="px-4 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors text-sm font-bold flex items-center gap-1"
                    >
                      <RiCloseLine className="w-4 h-4" /> Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-300 font-sans leading-relaxed">
                {user.bio || <span className="text-gray-600 italic">No bio set yet. Click the edit icon to tell the world about yourself!</span>}
              </p>
            )}
          </div>
        </motion.div>

        {/* ═══ Social Links ═══ */}
        <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl">
          <div className="bg-darker/90 backdrop-blur-3xl p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-orbitron font-bold text-sm tracking-wider text-gray-400">SOCIAL LINKS</h3>
              {!isEditingSocials && (
                <button onClick={() => setIsEditingSocials(true)} className="text-gray-500 hover:text-primary transition-colors p-1">
                  <RiEdit2Line className="w-4 h-4" />
                </button>
              )}
            </div>

            {isEditingSocials ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <RiDiscordLine className="w-5 h-5 text-[#5865F2] flex-shrink-0" />
                  <input
                    type="text"
                    value={socials.discord}
                    onChange={(e) => setSocials({ ...socials, discord: e.target.value })}
                    className="flex-grow bg-darker border border-white/10 rounded-lg px-3 py-2 text-white font-sans text-sm focus:outline-hidden focus:border-[#5865F2] transition-all"
                    placeholder="Discord username"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <RiTwitchLine className="w-5 h-5 text-[#9146FF] flex-shrink-0" />
                  <input
                    type="text"
                    value={socials.twitch}
                    onChange={(e) => setSocials({ ...socials, twitch: e.target.value })}
                    className="flex-grow bg-darker border border-white/10 rounded-lg px-3 py-2 text-white font-sans text-sm focus:outline-hidden focus:border-[#9146FF] transition-all"
                    placeholder="Twitch username"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <RiTwitterXLine className="w-5 h-5 text-white flex-shrink-0" />
                  <input
                    type="text"
                    value={socials.twitter}
                    onChange={(e) => setSocials({ ...socials, twitter: e.target.value })}
                    className="flex-grow bg-darker border border-white/10 rounded-lg px-3 py-2 text-white font-sans text-sm focus:outline-hidden focus:border-white transition-all"
                    placeholder="X (Twitter) handle"
                  />
                </div>
                <div className="flex justify-end gap-2 mt-2">
                  <button
                    onClick={() => handleSave({ socialLinks: socials })}
                    disabled={isLoading}
                    className="px-4 py-1.5 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg transition-colors text-sm font-bold flex items-center gap-1"
                  >
                    {isLoading ? <RiLoader4Line className="animate-spin w-4 h-4" /> : <RiCheckLine className="w-4 h-4" />}
                    Save
                  </button>
                  <button
                    onClick={() => { setIsEditingSocials(false); setSocials(user.socialLinks || { discord: '', twitch: '', twitter: '' }); setError(''); }}
                    className="px-4 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors text-sm font-bold flex items-center gap-1"
                  >
                    <RiCloseLine className="w-4 h-4" /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {[
                  { icon: <RiDiscordLine className="w-5 h-5 text-[#5865F2]" />, label: 'Discord', value: socials.discord },
                  { icon: <RiTwitchLine className="w-5 h-5 text-[#9146FF]" />, label: 'Twitch', value: socials.twitch },
                  { icon: <RiTwitterXLine className="w-5 h-5 text-white" />, label: 'X (Twitter)', value: socials.twitter },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-3 bg-dark/30 p-3 rounded-lg">
                    {s.icon}
                    <div>
                      <p className="text-xs text-gray-500">{s.label}</p>
                      <p className="text-sm font-sans text-gray-300">{s.value || <span className="text-gray-600 italic">Not linked</span>}</p>
                    </div>
                  </div>
                ))}
              </div>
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
