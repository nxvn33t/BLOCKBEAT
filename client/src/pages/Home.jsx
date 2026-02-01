import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Shield, Activity, Users, Zap, Server } from 'lucide-react';

const Home = () => {
  return (
    <div className="pt-24 flex flex-col items-center text-center relative overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-neonBlue/20 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-neonPurple/20 rounded-full blur-[100px] -z-10"></div>

      {/* --- HERO SECTION --- */}
      <div className="px-4 mb-24">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-orbitron font-bold leading-tight mt-10"
        >
          Track Crypto <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonPurple neon-text">
            In Real Time
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto"
        >
          Experience the market with live updates, global currency conversions, and futuristic analytics. 
          Join the next generation of traders.
        </motion.p>

        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10"
        >
          <Link to="/coins" className="flex items-center gap-2 px-8 py-4 bg-neonBlue/10 border border-neonBlue text-neonBlue font-bold rounded-full hover:bg-neonBlue hover:text-black transition-all mx-auto w-fit">
            Launch App <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>

      {/* --- FEATURES GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full px-4 mb-32">
        <div className="glass-card p-8 hover:border-neonBlue transition-colors group text-left">
          <div className="bg-neonBlue/20 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:bg-neonBlue group-hover:text-black transition">
            <Activity size={24} />
          </div>
          <h3 className="text-xl font-bold mb-2">Live Tracking</h3>
          <p className="text-gray-400 text-sm">
            Get second-by-second price updates from global exchanges without refreshing your page.
          </p>
        </div>

        <div className="glass-card p-8 hover:border-neonPurple transition-colors group text-left">
          <div className="bg-neonPurple/20 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:bg-neonPurple group-hover:text-black transition">
            <Globe size={24} />
          </div>
          <h3 className="text-xl font-bold mb-2">Global Currency</h3>
          <p className="text-gray-400 text-sm">
            Convert crypto prices instantly into USD, INR, EUR, JPY, and 6 other major currencies.
          </p>
        </div>

        <div className="glass-card p-8 hover:border-green-400 transition-colors group text-left">
          <div className="bg-green-400/20 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-400 group-hover:text-black transition">
            <Shield size={24} />
          </div>
          <h3 className="text-xl font-bold mb-2">Secure & Fast</h3>
          <p className="text-gray-400 text-sm">
            Built on the MERN stack with optimized caching to ensure lightning-fast data delivery.
          </p>
        </div>
      </div>

      {/* --- NEW: STATS SECTION --- */}
      <div className="w-full bg-black/40 border-y border-white/5 py-16 mb-24 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold font-orbitron text-white mb-2">24/7</div>
            <div className="text-gray-500 text-sm uppercase tracking-wider">Uptime</div>
          </div>
          <div>
            <div className="text-4xl font-bold font-orbitron text-neonBlue mb-2">10+</div>
            <div className="text-gray-500 text-sm uppercase tracking-wider">Currencies</div>
          </div>
          <div>
            <div className="text-4xl font-bold font-orbitron text-neonPurple mb-2">15ms</div>
            <div className="text-gray-500 text-sm uppercase tracking-wider">Latency</div>
          </div>
          <div>
            <div className="text-4xl font-bold font-orbitron text-white mb-2">100%</div>
            <div className="text-gray-500 text-sm uppercase tracking-wider">Free</div>
          </div>
        </div>
      </div>

      {/* --- INFO SECTION --- */}
      <div className="w-full max-w-4xl mx-auto px-4 mb-24 text-left">
        <h2 className="text-3xl font-orbitron font-bold mb-6 text-center">What is <span className="text-neonBlue">Cryptocurrency?</span></h2>
        <p className="text-gray-300 leading-relaxed text-lg text-center mb-8">
          Cryptocurrency is a digital or virtual form of currency that uses cryptography for security. 
          Unlike traditional currencies issued by governments (fiat), cryptocurrencies operate on decentralized 
          networks based on blockchain technology.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-lg border border-white/10">
                <Users className="text-neonBlue" />
                <div>
                    <h4 className="font-bold">Decentralized</h4>
                    <p className="text-xs text-gray-400">No central authority controls your money.</p>
                </div>
            </div>
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-lg border border-white/10">
                <Zap className="text-neonPurple" />
                <div>
                    <h4 className="font-bold">Lightning Fast</h4>
                    <p className="text-xs text-gray-400">Global transactions in minutes, not days.</p>
                </div>
            </div>
        </div>
      </div>

      {/* --- NEW: NEWSLETTER SECTION --- */}
      <div className="w-full max-w-3xl mx-auto px-4 mb-20">
        <div className="glass-card p-10 text-center border-neonBlue/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <Server size={150} />
            </div>
            
            <h2 className="text-2xl font-bold font-orbitron mb-4">Join the <span className="text-neonBlue">BLOCKBEAT</span> Ecosystem</h2>
            <p className="text-gray-400 mb-8">Stay ahead of the market. Get the latest crypto trends and platform updates directly to your inbox.</p>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center">
                <input type="email" placeholder="Enter your email" className="bg-black/50 border border-white/20 rounded-full px-6 py-3 text-white outline-none focus:border-neonBlue w-full md:w-80" />
                <button className="bg-neonBlue text-black font-bold px-8 py-3 rounded-full hover:bg-white transition">Subscribe</button>
            </div>
        </div>
      </div>

    </div>
  );
};

export default Home;