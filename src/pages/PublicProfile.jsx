import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  RiDiscordLine, 
  RiTwitchLine, 
  RiTwitterXLine,
  RiCalendarLine,
  RiShieldCheckLine,
  RiArrowLeftLine,
  RiUser3Fill
} from '@remixicon/react';

const PublicProfile = () => {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/user/profile/${username}`);
        const data = await res.json();
        if (data.success) {
          setProfile(data.user);
        } else {
          setError(data.message || 'Profile not found');
        }
      } catch (err) {
        console.error('Failed to fetch profile:', err);
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-20 container mx-auto px-4 flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-[#00ff88] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen pt-32 pb-20 container flex flex-col items-center justify-center">
        <h1 className="text-4xl font-orbitron font-bold text-accent mb-4">USER NOT FOUND</h1>
        <p className="text-gray-400 font-sans mb-8">{error}</p>
        <Link to="/" className="px-6 py-3 bg-primary/20 text-primary border border-primary/50 rounded-lg hover:bg-primary/30 transition-colors flex items-center gap-2">
          <RiArrowLeftLine /> Back to Arena
        </Link>
      </div>
    );
  }

  const memberSince = profile.createdAt
    ? new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Unknown';

  const socials = profile.socialLinks || { discord: '', twitch: '', twitter: '' };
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
        <motion.div variants={itemVariants}>
          <Link to="/" className="text-primary hover:text-white transition-colors flex items-center gap-2 text-sm font-sans mb-6">
            <RiArrowLeftLine className="w-4 h-4" /> Home
          </Link>
        </motion.div>

        {/* ═══ Profile Header Card ═══ */}
        <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl">
          <div className="bg-darker/90 backdrop-blur-3xl p-6 md:p-8 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary to-transparent opacity-50"></div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-28 h-28 rounded-full border-2 border-primary/50 shadow-[0_0_25px_rgba(0,255,170,0.3)] bg-dark flex items-center justify-center overflow-hidden">
                  {profile.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <RiUser3Fill size={48} className="text-primary/50" />
                  )}
                </div>
              </div>

              {/* User Info */}
              <div className="flex-grow w-full text-center md:text-left">
                <p className="font-orbitron text-2xl text-primary font-bold mb-1">{profile.username}</p>
                <h2 className="text-lg font-sans text-gray-300 mb-4">{profile.name}</h2>

                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className="px-3 py-1 bg-primary/10 border border-primary/30 text-primary rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <RiShieldCheckLine className="w-3 h-3" /> {profile.role || 'Gamer'}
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
            <h3 className="font-orbitron font-bold text-sm tracking-wider text-gray-400 mb-4">ABOUT</h3>
            <p className="text-gray-300 font-sans leading-relaxed">
              {profile.bio || <span className="text-gray-600 italic">This user prefers to stay mysterious.</span>}
            </p>
          </div>
        </motion.div>

        {/* ═══ Social Links (Only if profile is public & links exist) ═══ */}
        {hasSocials && (
          <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl">
            <div className="bg-darker/90 backdrop-blur-3xl p-6 rounded-2xl">
              <h3 className="font-orbitron font-bold text-sm tracking-wider text-gray-400 mb-4">SOCIALS</h3>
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
            </div>
          </motion.div>
        )}

      </motion.div>
    </div>
  );
};

export default PublicProfile;
