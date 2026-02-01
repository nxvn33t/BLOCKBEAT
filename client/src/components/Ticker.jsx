import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useApp } from '../context/AppContext';
import { TrendingUp, TrendingDown } from 'lucide-react';

const Ticker = () => {
  const { currency } = useApp();

  // 1. We define Backup Data so the strip is NEVER empty
  const backupData = [
    { id: 'bitcoin', symbol: 'btc', current_price: 42000, price_change_percentage_24h: 2.5 },
    { id: 'ethereum', symbol: 'eth', current_price: 2200, price_change_percentage_24h: 1.2 },
    { id: 'solana', symbol: 'sol', current_price: 98, price_change_percentage_24h: -1.5 },
    { id: 'ripple', symbol: 'xrp', current_price: 0.55, price_change_percentage_24h: 0.8 },
    { id: 'cardano', symbol: 'ada', current_price: 0.50, price_change_percentage_24h: -0.5 },
    { id: 'dogecoin', symbol: 'doge', current_price: 0.08, price_change_percentage_24h: 5.0 },
    // Duplicate for scrolling effect
    { id: 'bitcoin-2', symbol: 'btc', current_price: 42000, price_change_percentage_24h: 2.5 },
    { id: 'ethereum-2', symbol: 'eth', current_price: 2200, price_change_percentage_24h: 1.2 },
  ];

  // 2. Initialize state WITH data (no loading state needed)
  const [tickerData, setTickerData] = useState(backupData);

  useEffect(() => {
    const fetchLiveTicker = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/coins/markets?vs_currency=${currency}&per_page=10`);
        if (data && data.length > 0) {
          setTickerData([...data, ...data]); // Duplicate for scroll
        }
      } catch (error) {
        console.warn("Ticker API failed, using backup data.");
        // We do nothing here, so it keeps showing the backupData
      }
    };

    fetchLiveTicker();
  }, [currency]);

  return (
    <div className="fixed top-0 left-0 w-full h-8 bg-black/90 border-b border-white/5 z-40 overflow-hidden flex items-center backdrop-blur-sm">
      {/* FIX: We removed 'animate-scroll' class from here and wrote the animation manually 
         in the style{{}} tag so we can control the math.
      */}
      <div 
        className="flex gap-8 px-4"
        style={{
          width: 'max-content',
          // Formula: 3 seconds per coin. If 20 coins, take 60 seconds. If 5 coins, take 15 seconds.
          // This ensures the speed (velocity) stays exactly the same.
          animation: `scroll ${tickerData.length * 3}s linear infinite`, 
        }}
      >
        {/* We map twice to create a seamless infinite loop */}
        {[...tickerData, ...tickerData].map((coin, index) => (
          <div key={`${coin.id}-${index}`} className="flex items-center gap-2 text-xs font-bold whitespace-nowrap">
            <span className="text-neonBlue uppercase">{coin.symbol}</span>
            <span className="text-white">
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: currency.toUpperCase() }).format(coin.current_price)}
            </span>
            <span className={`flex items-center ${coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {coin.price_change_percentage_24h >= 0 ? <TrendingUp size={12} className="mr-1"/> : <TrendingDown size={12} className="mr-1"/>}
              {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
      
      {/* Keep the animation keyframes in CSS or add them here if missing */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default Ticker;