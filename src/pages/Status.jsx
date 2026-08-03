// src/pages/Status.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Status = () => {
  const overallStatus = "Operational"; // 'Operational', 'Degraded', 'Outage'

  const systems = [
    { name: "Game Servers (NA)", status: "Operational", uptime: "99.99%" },
    { name: "Game Servers (EU)", status: "Operational", uptime: "99.98%" },
    { name: "Game Servers (ASIA)", status: "Operational", uptime: "99.95%" },
    { name: "Matchmaking API", status: "Operational", uptime: "100%" },
    { name: "Tournament Engine", status: "Operational", uptime: "99.99%" },
    { name: "Authentication Services", status: "Operational", uptime: "100%" },
    { name: "Payment Gateway", status: "Operational", uptime: "100%" },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Operational': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'Degraded': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'Outage': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  const getStatusIndicator = (status) => {
    switch(status) {
      case 'Operational': return 'bg-green-400';
      case 'Degraded': return 'bg-yellow-400';
      case 'Outage': return 'bg-red-400';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="bg-darker text-white min-h-screen pt-24 pb-12">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container relative z-10 max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-black text-gradient font-orbitron mb-6 uppercase">
            System Status
          </h1>
          <p className="text-light/70 font-montserrat text-lg">
            Real-time health of Nexus Arena services and APIs.
          </p>
        </motion.div>

        {/* Overall Status Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className={`rounded-2xl p-6 md:p-8 mb-12 border flex items-center gap-6 ${getStatusColor(overallStatus)}`}
        >
          <div className="relative flex h-8 w-8">
            {overallStatus === 'Operational' && (
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${getStatusIndicator(overallStatus)}`}></span>
            )}
            <span className={`relative inline-flex rounded-full h-8 w-8 ${getStatusIndicator(overallStatus)}`}></span>
          </div>
          <div>
            <h2 className="text-2xl font-bold font-orbitron">All Systems {overallStatus}</h2>
            <p className="font-montserrat text-sm opacity-80 mt-1">Last updated: Just now</p>
          </div>
        </motion.div>

        {/* System Breakdown */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-glass rounded-2xl border border-white/5 overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-white/5 bg-black/20">
            <h3 className="font-bold font-orbitron text-lg">Core Services</h3>
          </div>
          <div className="divide-y divide-white/5">
            {systems.map((sys, idx) => (
              <div key={idx} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/5 transition-colors">
                <div className="font-montserrat font-medium text-white">{sys.name}</div>
                <div className="flex items-center gap-8">
                  <div className="text-xs text-light/50 font-montserrat w-24 text-right">
                    {sys.uptime} uptime
                  </div>
                  <div className="flex items-center gap-2 w-32 justify-end">
                    <span className={`w-2 h-2 rounded-full ${getStatusIndicator(sys.status)}`}></span>
                    <span className={`text-sm font-bold font-montserrat ${
                      sys.status === 'Operational' ? 'text-green-400' :
                      sys.status === 'Degraded' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {sys.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Incidents */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <h3 className="text-2xl font-bold font-orbitron mb-6 text-white">Past Incidents</h3>
          <div className="space-y-4">
            <div className="bg-glass rounded-xl p-6 border border-white/5">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold font-montserrat text-lg text-white">Scheduled Maintenance (NA Servers)</h4>
                <span className="text-sm text-light/50 font-montserrat">Aug 01, 2026</span>
              </div>
              <p className="text-light/70 font-montserrat text-sm">
                <strong className="text-white">Resolved</strong> - The scheduled maintenance has been completed successfully. All North American game servers are back online and fully operational.
              </p>
            </div>
            
            <div className="bg-glass rounded-xl p-6 border border-white/5">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold font-montserrat text-lg text-white">Matchmaking API Degradation</h4>
                <span className="text-sm text-light/50 font-montserrat">Jul 28, 2026</span>
              </div>
              <p className="text-light/70 font-montserrat text-sm mb-3">
                <strong className="text-white">Resolved</strong> - We have identified and fixed the issue causing slow matchmaking times. 
              </p>
              <p className="text-light/70 font-montserrat text-sm">
                <strong className="text-white">Investigating</strong> - We are seeing elevated latency in the matchmaking queue. Our engineers are investigating.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Status;
