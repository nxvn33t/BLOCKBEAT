import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Activity, Menu, X } from 'lucide-react'; // <--- This line is crucial

const Navbar = () => {
  const { currency, setCurrency, currencies } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50 transition-all duration-300">
      <div className="bg-[#0a0a12]/60 backdrop-blur-3xl backdrop-saturate-150 border border-white/10 rounded-2xl px-6 py-3 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] flex justify-between items-center relative overflow-hidden">
          
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neonBlue to-transparent opacity-50"></div>

          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-neonBlue/10 p-2 rounded-lg border border-neonBlue/20 group-hover:border-neonBlue transition-colors">
              <Activity className="text-neonBlue animate-beat" size={24} />
            </div>
            <span className="text-2xl font-orbitron font-bold tracking-wider text-white">
              BLOCK<span className="text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonPurple">BEAT</span>
            </span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            {['/', '/coins', '/about', '/contact'].map((path) => (
              <Link 
                key={path}
                to={path} 
                className={`relative text-sm font-bold uppercase tracking-widest hover:text-white transition-colors py-2 ${isActive(path) ? 'text-white' : 'text-gray-400'}`}
              >
                {path === '/' ? 'Home' : path.substring(1)}
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-neonBlue shadow-[0_0_10px_#00f3ff] transition-transform duration-300 ${isActive(path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'}`}></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <select 
                value={currency} 
                onChange={(e) => setCurrency(e.target.value)}
                className="appearance-none bg-black/60 border border-white/10 rounded-lg pl-3 pr-8 py-1.5 text-xs font-bold uppercase text-neonBlue focus:border-neonBlue outline-none cursor-pointer hover:bg-white/5 transition"
              >
                {currencies.map(c => <option key={c} value={c}>{c.toUpperCase()}</option>)}
              </select>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-neonBlue text-[10px]">▼</div>
            </div>

            <button 
              className="md:hidden text-white hover:text-neonBlue transition"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden mt-2 bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
             {['/', '/coins', '/about', '/contact'].map((path) => (
              <Link 
                key={path}
                to={path}
                onClick={() => setIsOpen(false)}
                className={`text-center py-2 font-bold uppercase tracking-widest border-b border-white/5 last:border-0 ${isActive(path) ? 'text-neonBlue' : 'text-gray-400'}`}
              >
                {path === '/' ? 'Home' : path.substring(1)}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  );
};
export default Navbar;