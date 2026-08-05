import React, { useEffect, useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  RiGamepadLine,
  RiTrophyLine,
  RiShieldStarLine,
  RiTimeLine,
  RiUserLine,
  RiSettings3Line,
  RiTeamLine,
  RiShoppingBag3Line,
  RiUser3Fill
} from '@remixicon/react';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (e) {
        console.error("Failed to parse user data", e);
      }
    }
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-darker pt-32 pb-20 flex justify-center items-center">
        <div className="text-primary font-orbitron text-2xl animate-pulse">LOADING...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'August 2026';
    const date = new Date(dateString);
    if (isNaN(date)) return 'August 2026';
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const stats = [
    { title: 'Games Played', value: '147', icon: RiGamepadLine, color: 'text-primary', glow: 'hover:shadow-[0_0_20px_rgba(0,255,136,0.3)]' },
    { title: 'Win Rate', value: '68%', icon: RiTrophyLine, color: 'text-secondary', glow: 'hover:shadow-[0_0_20px_rgba(0,162,255,0.3)]' },
    { title: 'Current Rank', value: 'Diamond', icon: RiShieldStarLine, color: 'text-accent', glow: 'hover:shadow-[0_0_20px_rgba(255,0,128,0.3)]' },
    { title: 'Hours Played', value: '892', icon: RiTimeLine, color: 'text-yellow-400', glow: 'hover:shadow-[0_0_20px_rgba(250,204,21,0.3)]' },
  ];

  const activities = [
    { text: 'Joined Valorant Pro League Tournament', time: '2 hours ago', icon: RiGamepadLine },
    { text: 'Won 1v1 Arena against ShadowStrike', time: '5 hours ago', icon: RiTrophyLine },
    { text: 'Earned Diamond Rank in Competitive', time: '1 day ago', icon: RiShieldStarLine },
    { text: 'Completed Weekly Challenge: 50 Kills', time: '2 days ago', icon: RiTimeLine },
    { text: 'Joined Nexus Arena', time: '1 week ago', icon: RiTeamLine },
  ];

  const quickActions = [
    { text: 'View Profile', to: `/u/${user.username}`, icon: RiUserLine },
    { text: 'Settings', to: '/settings', icon: RiSettings3Line },
    { text: 'Community', to: '/community', icon: RiTeamLine },
    { text: 'Store', to: '/store', icon: RiShoppingBag3Line },
  ];

  return (
    <div className="min-h-screen bg-darker pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {/* Welcome Header */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center sm:items-start gap-6 gaming-card p-6 md:p-8 bg-dark/50 border border-primary/20 backdrop-blur-md rounded-2xl">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary shrink-0 bg-dark flex items-center justify-center">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.username} className="w-full h-full object-cover" />
              ) : (
                <RiUser3Fill size={48} className="text-primary/50" />
              )}
            </div>
            <div className="text-center sm:text-left">
              <h1 className="font-orbitron text-3xl md:text-4xl text-white/80 uppercase leading-tight">
                WELCOME BACK, <br className="hidden sm:block" />
                <span className="text-gradient font-bold">{user.username}</span>
              </h1>
              <p className="font-sans text-white/50 mt-2">
                Member since {formatDate(user.createdAt)}
              </p>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="font-orbitron text-2xl text-white/90 uppercase border-b border-white/10 pb-2">Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className={`gaming-card p-6 bg-dark/50 border border-primary/20 backdrop-blur-md rounded-2xl transition-all duration-300 ${stat.glow}`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-sans text-white/60 font-medium">{stat.title}</h3>
                      <Icon className={`${stat.color}`} size={24} />
                    </div>
                    <div className={`font-orbitron text-4xl font-bold ${stat.color}`}>
                      {stat.value}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Activity */}
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
              <h2 className="font-orbitron text-2xl text-white/90 uppercase border-b border-white/10 pb-2">Recent Activity</h2>
              <div className="gaming-card p-6 md:p-8 bg-dark/50 border border-primary/20 backdrop-blur-md rounded-2xl relative">
                {/* Timeline Line */}
                <div className="absolute left-[39px] md:left-[47px] top-12 bottom-12 w-0.5 bg-primary/20 hidden sm:block"></div>
                <div className="space-y-8">
                  {activities.map((activity, index) => {
                    const Icon = activity.icon;
                    return (
                      <div key={index} className="flex flex-col sm:flex-row gap-4 sm:gap-6 relative z-10">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-darker border border-primary text-primary flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(0,255,136,0.2)]">
                          <Icon size={20} className="md:w-6 md:h-6" />
                        </div>
                        <div className="flex-1 bg-darker/60 border border-white/5 rounded-xl p-4 hover:border-primary/30 transition-colors">
                          <p className="font-sans text-white/90 font-medium">{activity.text}</p>
                          <p className="font-sans text-sm text-white/40 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h2 className="font-orbitron text-2xl text-white/90 uppercase border-b border-white/10 pb-2">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <Link key={index} to={action.to} className="block">
                      <motion.div
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-4 gaming-card p-4 bg-dark/50 border border-primary/20 backdrop-blur-md rounded-xl hover:border-primary transition-all duration-300 cursor-pointer group"
                      >
                        <div className="w-12 h-12 rounded-lg bg-darker flex items-center justify-center group-hover:text-primary transition-colors text-white/70 shadow-inner">
                          <Icon size={24} />
                        </div>
                        <span className="font-orbitron text-white/80 group-hover:text-white transition-colors uppercase tracking-wider">{action.text}</span>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
