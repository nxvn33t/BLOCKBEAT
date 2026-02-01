import React from 'react';
import { Github, Twitter, Linkedin, Activity } from 'lucide-react'; // <--- Added Activity here

const Footer = () => {
  return (
    <footer className="w-full bg-black/80 border-t border-white/10 pt-10 pb-6 mt-20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* Brand */}
        <div>
           <div className="flex items-center justify-center md:justify-start gap-2 text-xl font-orbitron font-bold text-white mb-4">
             <Activity className="text-neonBlue" /> BLOCK<span className="text-neonPurple">BEAT</span>
           </div>
          <p className="text-gray-400 text-sm">
            Real-time cryptocurrency tracking with a futuristic interface. 
            Powered by the MERN stack.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-white mb-2">Quick Links</h3>
          <a href="/" className="text-gray-400 hover:text-neonBlue transition">Home</a>
          <a href="/coins" className="text-gray-400 hover:text-neonBlue transition">Market</a>
          <a href="/contact" className="text-gray-400 hover:text-neonBlue transition">Contact</a>
        </div>

        {/* Socials */}
        <div>
           <h3 className="font-bold text-white mb-4">Connect</h3>
           <div className="flex justify-center md:justify-start gap-6">
             <a href="#" className="text-gray-400 hover:text-white hover:scale-110 transition"><Github size={20} /></a>
             <a href="#" className="text-gray-400 hover:text-blue-400 hover:scale-110 transition"><Twitter size={20} /></a>
             <a href="#" className="text-gray-400 hover:text-blue-600 hover:scale-110 transition"><Linkedin size={20} /></a>
           </div>
        </div>
      </div>

      <div className="text-center text-gray-600 text-xs mt-10">
        &copy; {new Date().getFullYear()} BLOCKBEAT. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;