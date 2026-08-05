import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  RiArrowLeftLine,
  RiUser3Fill,
  RiGamepadLine,
  RiTrophyLine,
  RiSwordLine,
  RiFireLine,
  RiInstagramLine,
  RiYoutubeLine,
  RiFacebookCircleLine,
  RiTwitterXLine,
  RiShieldCheckLine,
  RiCalendarLine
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

  const socials = profile.socialLinks || { instagram: '', youtube: '', twitter: '', facebook: '' };
  const hasSocials = socials.instagram || socials.youtube || socials.twitter || socials.facebook;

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

  // Mock Data for a populated feel
  const mockStats = [
    { label: 'Games Played', value: '342', icon: <RiGamepadLine className="text-primary w-6 h-6" /> },
    { label: 'Win Rate', value: '68%', icon: <RiTrophyLine className="text-secondary w-6 h-6" /> },
    { label: 'Current Streak', value: '5 Wins', icon: <RiFireLine className="text-yellow-500 w-6 h-6" /> },
  ];

  const mockMatches = [
    { game: 'Valorant', result: 'VICTORY', score: '13 - 10', date: '2 hours ago', color: 'text-[#00ff88]' },
    { game: 'Apex Legends', result: '2ND PLACE', score: '5 Kills', date: '5 hours ago', color: 'text-yellow-400' },
    { game: 'Valorant', result: 'DEFEAT', score: '9 - 13', date: '1 day ago', color: 'text-[#ff0080]' },
  ];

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

        {/* ═══ Stats & Socials Grid ═══ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* ═══ Gaming Stats ═══ */}
          <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl h-full">
            <div className="bg-darker/90 backdrop-blur-3xl p-6 rounded-2xl h-full">
              <h3 className="font-orbitron font-bold text-sm tracking-wider text-gray-400 mb-6">GAMING STATS</h3>
              <div className="space-y-4">
                {mockStats.map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-dark/30 p-3 rounded-lg border border-white/5 hover:border-primary/20 transition-colors">
                    <div className="p-2 bg-dark rounded-lg">
                      {stat.icon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-sans">{stat.label}</p>
                      <p className="text-lg font-orbitron font-bold text-gray-200">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ═══ Social Links (Only if profile is public & links exist) ═══ */}
          {hasSocials ? (
            <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl h-full">
              <div className="bg-darker/90 backdrop-blur-3xl p-6 rounded-2xl h-full">
                <h3 className="font-orbitron font-bold text-sm tracking-wider text-gray-400 mb-6">SOCIALS</h3>
                <div className="space-y-4">
                  {[
                    { icon: <RiInstagramLine className="w-6 h-6 text-[#E1306C]" />, label: 'Instagram', value: socials.instagram, url: `https://instagram.com/${socials.instagram.replace('@', '').replace('https://instagram.com/', '')}` },
                    { icon: <RiYoutubeLine className="w-6 h-6 text-[#FF0000]" />, label: 'YouTube', value: socials.youtube, url: `https://youtube.com/${socials.youtube.replace('https://youtube.com/', '')}` },
                    { icon: <RiTwitterXLine className="w-6 h-6 text-white" />, label: 'X (Twitter)', value: socials.twitter, url: `https://x.com/${socials.twitter.replace('https://x.com/', '').replace('@', '')}` },
                    { icon: <RiFacebookCircleLine className="w-6 h-6 text-[#1877F2]" />, label: 'Facebook', value: socials.facebook, url: `https://facebook.com/${socials.facebook.replace('https://facebook.com/', '')}` },
                  ].filter(s => s.value).map((s) => {
                    const content = (
                      <>
                        <div className="p-2 bg-dark rounded-lg group-hover:scale-110 transition-transform">
                          {s.icon}
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-sans">{s.label}</p>
                          <p className="text-sm font-sans text-gray-300 font-medium group-hover:text-primary transition-colors">{s.value}</p>
                        </div>
                      </>
                    );
                    
                    const commonClasses = "group flex items-center gap-4 bg-dark/30 p-3 rounded-lg border border-white/5 hover:border-primary/50 transition-colors w-full text-left cursor-pointer";

                    if (s.type === 'copy') {
                      return (
                        <button 
                          key={s.label} 
                          className={commonClasses}
                          onClick={() => {
                            navigator.clipboard.writeText(s.value);
                            alert(`${s.label} handle copied to clipboard!`);
                          }}
                          title={`Copy ${s.label} handle`}
                        >
                          {content}
                        </button>
                      );
                    }

                    return (
                      <a 
                        key={s.label} 
                        href={s.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={commonClasses}
                        title={`Visit ${s.label} profile`}
                      >
                        {content}
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl h-full">
              <div className="bg-darker/90 backdrop-blur-3xl p-6 rounded-2xl h-full flex flex-col items-center justify-center text-center">
                <RiUser3Fill className="w-12 h-12 text-gray-600 mb-3" />
                <h3 className="font-orbitron font-bold text-sm tracking-wider text-gray-400 mb-2">NO SOCIALS LINKED</h3>
                <p className="text-gray-500 text-xs">This user has not connected any social accounts.</p>
              </div>
            </motion.div>
          )}
        </div>

        {/* ═══ Recent Matches ═══ */}
        <motion.div variants={itemVariants} className="gaming-card p-0.5 rounded-2xl">
          <div className="bg-darker/90 backdrop-blur-3xl p-6 rounded-2xl">
            <h3 className="font-orbitron font-bold text-sm tracking-wider text-gray-400 mb-6 flex items-center gap-2">
              <RiSwordLine className="w-4 h-4" /> RECENT MATCHES
            </h3>
            <div className="space-y-3">
              {mockMatches.map((match, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-dark/30 rounded-xl border border-white/5 hover:bg-dark/50 hover:border-primary/20 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4">
                    <span className="font-orbitron text-gray-300 font-medium">{match.game}</span>
                    <span className="hidden md:inline text-gray-600">•</span>
                    <span className="text-xs text-gray-500">{match.date}</span>
                  </div>
                  <div className="text-right flex flex-col md:flex-row md:items-center gap-1 md:gap-4">
                    <span className="text-sm text-gray-400">{match.score}</span>
                    <span className={`font-orbitron font-bold ${match.color}`}>{match.result}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default PublicProfile;
