import React from 'react';
import { motion } from 'framer-motion';
import { User, Code, GraduationCap, Heart, Cpu, Database, Layout, Server, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-28 pb-10 px-6 min-h-screen max-w-6xl mx-auto">
      
      {/* Header Section */}
      <div className="text-center mb-20">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-orbitron font-bold mb-4"
        >
          About <span className="text-neonBlue">BLOCKBEAT</span>
        </motion.h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Built for the decentralized future, designed for the modern trader.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        
        {/* Card 1: The Mission */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 border-l-4 border-l-neonPurple"
        >
          <div className="flex items-center gap-3 mb-4">
            <Heart className="text-neonPurple" size={32} />
            <h2 className="text-2xl font-bold font-orbitron">Our Mission</h2>
          </div>
          <p className="text-gray-300 leading-relaxed mb-4">
            We believe financial data should be accessible, beautiful, and fast. BLOCKBEAT was built to strip away the noise of complex exchanges and provide a pure, real-time window into the crypto market.
          </p>
          <p className="text-gray-400 text-sm">
            Whether you are tracking Bitcoin's dominance or hunting for the next altcoin gem, we provide the data you need without the clutter.
          </p>
        </motion.div>

        {/* Card 2: The Developer */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-8 border-l-4 border-l-neonBlue relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Code size={100} />
          </div>

          <div className="flex items-center gap-3 mb-6">
            <User className="text-neonBlue" size={32} />
            <h2 className="text-2xl font-bold font-orbitron">The Developer</h2>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold text-white">Navneet Singh Deshwal</h3>
              <p className="text-neonBlue text-sm">Full Stack Developer</p>
            </div>

            <div className="flex items-start gap-3 bg-white/5 p-4 rounded-lg border border-white/5">
              <GraduationCap className="text-gray-400 mt-1" size={20} />
              <div>
                <p className="font-bold text-gray-200">B.Tech in CSE</p>
                <p className="text-sm text-gray-400">Dr. A.P.J. Abdul Kalam Technical University (AKTU)</p>
                <p className="text-xs text-neonPurple mt-1 border border-neonPurple/30 inline-block px-2 py-0.5 rounded">
                  First Division with Distinction
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400 mt-2">
              <Cpu size={16} />
              <span>Passionate about AI, Blockchain & Web3</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* --- NEW: TECH STACK SECTION --- */}
      <div className="mb-20">
        <h2 className="text-2xl font-orbitron font-bold text-center mb-10">Powered By <span className="text-neonBlue">MERN Stack</span></h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="glass-card p-6 flex flex-col items-center gap-3 hover:bg-white/5 transition">
                <Database className="text-green-500" size={40} />
                <span className="font-bold">MongoDB</span>
                <span className="text-xs text-gray-500">Flexible Data Store</span>
            </div>
            <div className="glass-card p-6 flex flex-col items-center gap-3 hover:bg-white/5 transition">
                <Server className="text-gray-300" size={40} />
                <span className="font-bold">Express.js</span>
                <span className="text-xs text-gray-500">Robust API Layer</span>
            </div>
            <div className="glass-card p-6 flex flex-col items-center gap-3 hover:bg-white/5 transition">
                <Layout className="text-blue-400" size={40} />
                <span className="font-bold">React + Vite</span>
                <span className="text-xs text-gray-500">Fast UI Rendering</span>
            </div>
            <div className="glass-card p-6 flex flex-col items-center gap-3 hover:bg-white/5 transition">
                <Cpu className="text-green-600" size={40} />
                <span className="font-bold">Node.js</span>
                <span className="text-xs text-gray-500">Scalable Backend</span>
            </div>
        </div>
      </div>

      {/* --- NEW: ROADMAP SECTION --- */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-orbitron font-bold text-center mb-10">Future <span className="text-neonPurple">Roadmap</span></h2>
        
        <div className="space-y-6">
            {/* Phase 1 */}
            <div className="flex gap-4 opacity-50">
                <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-neonBlue flex items-center justify-center text-black font-bold text-sm">✓</div>
                    <div className="w-0.5 h-full bg-gray-700 my-2"></div>
                </div>
                <div className="pb-8">
                    <h4 className="text-lg font-bold text-neonBlue">Phase 1: Foundation</h4>
                    <p className="text-gray-400 text-sm">Launch MVP with real-time tracking, currency conversion, and UI themes.</p>
                </div>
            </div>

            {/* Phase 2 (Active) */}
            <div className="flex gap-4">
                <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-neonPurple flex items-center justify-center text-white font-bold text-sm animate-pulse">2</div>
                    <div className="w-0.5 h-full bg-gray-700 my-2"></div>
                </div>
                <div className="pb-8">
                    <h4 className="text-lg font-bold text-neonPurple">Phase 2: Analytics (Current)</h4>
                    <p className="text-gray-300 text-sm">Implementing historical charts, portfolio tracking, and user accounts.</p>
                </div>
            </div>

            {/* Phase 3 */}
            <div className="flex gap-4 opacity-60">
                <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full border border-gray-500 flex items-center justify-center text-gray-500 font-bold text-sm">3</div>
                </div>
                <div>
                    <h4 className="text-lg font-bold text-gray-400">Phase 3: AI Prediction</h4>
                    <p className="text-gray-500 text-sm">Machine learning models to predict market trends and sentiment analysis.</p>
                </div>
            </div>
        </div>
      </div>

    </div>
  );
};

export default About;