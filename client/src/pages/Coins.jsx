import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Star, TrendingUp, TrendingDown } from 'lucide-react';

const Coins = () => {
  const { currency, symbol, watchlist, toggleWatchlist } = useApp();
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showWatchlist, setShowWatchlist] = useState(false);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        // 1. Try Local Backend First
        const { data } = await axios.get(`http://localhost:5000/api/coins/markets?vs_currency=${currency}`);
        setCoins(data);
        setLoading(false);
      } catch (backendError) {
        console.warn("Backend failed, trying public API...");
        try {
          // 2. Fallback to Direct CoinGecko API if backend is down
          const { data } = await axios.get(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=100&page=1&sparkline=false`);
          setCoins(data);
          setLoading(false);
        } catch (apiError) {
          console.error("All APIs failed:", apiError);
          setLoading(false);
        }
      }
    };
    
    fetchCoins();
    // Refresh data every 30 seconds
    const interval = setInterval(fetchCoins, 30000); 
    return () => clearInterval(interval);
  }, [currency]);

  // Filter Logic: Search + Watchlist
  const filteredCoins = coins.filter(coin => {
    const matchesSearch = coin.name.toLowerCase().includes(search.toLowerCase()) || coin.symbol.toLowerCase().includes(search.toLowerCase());
    const matchesWatchlist = showWatchlist ? watchlist.includes(coin.id) : true;
    return matchesSearch && matchesWatchlist;
  });

  return (
    <div className="pt-32 px-4 pb-20 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-orbitron font-bold">Market <span className="text-neonBlue">Live</span></h1>
        
        <div className="flex gap-4 w-full md:w-auto">
            <button 
                onClick={() => setShowWatchlist(!showWatchlist)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${showWatchlist ? 'bg-neonPurple text-white border-neonPurple' : 'bg-black/40 border-white/20'}`}
            >
                <Star size={18} fill={showWatchlist ? "white" : "none"} /> Watchlist
            </button>
            <input 
                type="text" 
                placeholder="Search coins..." 
                className="bg-black/40 border border-white/20 rounded-lg px-4 py-2 outline-none focus:border-neonBlue text-white w-full"
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left border-collapse">
            <thead className="bg-white/5 text-gray-400 text-sm uppercase">
                <tr>
                    <th className="p-4">Asset</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">24h Change</th>
                    <th className="p-4 hidden md:table-cell">Market Cap</th>
                    <th className="p-4">Watch</th>
                </tr>
            </thead>
            <tbody>
                {filteredCoins.map(coin => (
                    <tr key={coin.id} className="border-b border-white/5 hover:bg-white/5 transition">
                        <td className="p-4">
                            <Link to={`/coin/${coin.id}`} className="flex items-center gap-3 hover:text-neonBlue transition">
                                <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                                <div>
                                    <p className="font-bold">{coin.symbol.toUpperCase()}</p>
                                    <p className="text-xs text-gray-400">{coin.name}</p>
                                </div>
                            </Link>
                        </td>
                        <td className="p-4 font-orbitron tracking-wide">
                            {symbol}{coin.current_price.toLocaleString()}
                        </td>
                        <td className="p-4">
                            <span className={`flex items-center ${coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                {coin.price_change_percentage_24h >= 0 ? <TrendingUp size={16} className="mr-1"/> : <TrendingDown size={16} className="mr-1"/>}
                                {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                            </span>
                        </td>
                        <td className="p-4 text-gray-400 hidden md:table-cell">
                            {symbol}{coin.market_cap.toLocaleString()}
                        </td>
                        <td className="p-4">
                            <button onClick={() => toggleWatchlist(coin.id)} className="hover:scale-110 transition">
                                <Star 
                                    size={20} 
                                    className={watchlist.includes(coin.id) ? "text-neonPurple" : "text-gray-600"} 
                                    fill={watchlist.includes(coin.id) ? "#bc13fe" : "none"}
                                />
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default Coins;