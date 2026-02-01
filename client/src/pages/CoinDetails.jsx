import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useApp } from '../context/AppContext';
import { Line } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend,
  Filler // Import Filler for the glow effect
} from 'chart.js';

// Register the Filler plugin
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const CoinDetails = () => {
  const { id } = useParams();
  const { currency, symbol } = useApp();
  const [days, setDays] = useState(1);
  const [chartData, setChartData] = useState([]);
  const [coinData, setCoinData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // 1. Fetch Historical Chart Data (Direct from CoinGecko is usually fine for charts)
        const chartRes = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=${currency}&days=${days}`);
        setChartData(chartRes.data.prices);

        // 2. Fetch Coin Details (Try Backend -> Fallback to Public API)
        try {
          // Try Local Backend
          const { data } = await axios.get(`http://localhost:5000/api/coins/markets?vs_currency=${currency}&ids=${id}`);
          setCoinData(data[0]);
        } catch (backendError) {
          console.warn("Backend failed, fetching details from public API...");
          // Fallback to Public API
          const { data } = await axios.get(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&ids=${id}`);
          setCoinData(data[0]);
        }
        
      } catch (error) {
        console.error("Error fetching deep dive data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, currency, days]);

  if (loading || !coinData || !chartData) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
         <div className="text-neonBlue text-xl animate-pulse font-orbitron">Loading Deep Dive...</div>
      </div>
    );
  }

  return (
    <div className="pt-32 px-4 max-w-6xl mx-auto pb-20 min-h-screen">
        
        {/* Header Stats */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
            <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
                    <img src={coinData.image} alt={coinData.name} className="w-16 h-16 rounded-full border-2 border-neonBlue shadow-[0_0_15px_#00f3ff]" />
                    <div>
                        <h1 className="text-4xl font-orbitron font-bold capitalize">
                            {coinData.name}
                        </h1>
                        <span className="text-gray-500 text-xl font-bold tracking-widest">{coinData.symbol.toUpperCase()}</span>
                    </div>
                </div>
                
                <div className="flex gap-4 justify-center md:justify-start mt-2">
                    <span className="px-3 py-1 bg-white/5 border border-white/10 rounded text-sm">Rank #{coinData.market_cap_rank}</span>
                    <span className={`px-3 py-1 rounded text-sm font-bold ${coinData.price_change_percentage_24h > 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {coinData.price_change_percentage_24h > 0 ? '▲' : '▼'} {coinData.price_change_percentage_24h.toFixed(2)}%
                    </span>
                </div>
            </div>
            
            <div className="text-center md:text-right bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
                <div className="text-5xl font-bold font-orbitron text-white mb-1">
                    {symbol}{coinData.current_price.toLocaleString()}
                </div>
                <div className="text-neonBlue text-sm font-bold tracking-wider uppercase">Current Price</div>
            </div>
        </div>

        {/* Chart Container */}
        <div className="glass-card p-6 md:p-8 mb-8 relative">
            <div className="flex gap-2 md:gap-4 mb-8 justify-center md:justify-end">
                {[1, 7, 30, 365].map(d => (
                    <button 
                        key={d} 
                        onClick={() => setDays(d)}
                        className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${days === d ? 'bg-neonBlue text-black shadow-[0_0_15px_rgba(0,243,255,0.5)]' : 'bg-black/40 text-gray-400 hover:text-white border border-white/10'}`}
                    >
                        {d === 1 ? '24H' : d === 365 ? '1Y' : `${d}D`}
                    </button>
                ))}
            </div>
            
            <div className="h-[400px] w-full">
                <Line 
                    data={{
                        labels: chartData.map(coin => {
                            let date = new Date(coin[0]);
                            return days === 1 ? date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : date.toLocaleDateString();
                        }),
                        datasets: [{
                            data: chartData.map(coin => coin[1]),
                            label: `Price`,
                            borderColor: '#00f3ff',
                            backgroundColor: (context) => {
                                const ctx = context.chart.ctx;
                                const gradient = ctx.createLinearGradient(0, 0, 0, 400);
                                gradient.addColorStop(0, "rgba(0, 243, 255, 0.4)");
                                gradient.addColorStop(1, "rgba(0, 243, 255, 0)");
                                return gradient;
                            },
                            borderWidth: 2,
                            pointRadius: 0,
                            pointHoverRadius: 6,
                            tension: 0.4,
                            fill: true,
                        }]
                    }}
                    options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        interaction: {
                            mode: 'index',
                            intersect: false,
                        },
                        plugins: { 
                            legend: { display: false },
                            tooltip: {
                                backgroundColor: 'rgba(0,0,0,0.8)',
                                titleColor: '#00f3ff',
                                bodyColor: '#fff',
                                borderColor: 'rgba(255,255,255,0.1)',
                                borderWidth: 1,
                                padding: 12,
                                displayColors: false,
                            }
                        },
                        scales: {
                            x: { 
                                grid: { display: false },
                                ticks: { color: '#666', maxTicksLimit: 8 }
                            },
                            y: { 
                                grid: { color: 'rgba(255,255,255,0.05)' },
                                ticks: { color: '#666', callback: (value) => `${symbol}${value.toLocaleString()}` }
                            }
                        }
                    }}
                />
            </div>
        </div>

        {/* Additional Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-card p-6 text-center">
                <h3 className="text-gray-400 text-xs uppercase mb-2">Market Cap</h3>
                <p className="text-xl font-bold font-orbitron">{symbol}{coinData.market_cap.toLocaleString()}</p>
            </div>
            <div className="glass-card p-6 text-center">
                <h3 className="text-gray-400 text-xs uppercase mb-2">24h High</h3>
                <p className="text-xl font-bold font-orbitron text-green-400">{symbol}{coinData.high_24h.toLocaleString()}</p>
            </div>
            <div className="glass-card p-6 text-center">
                <h3 className="text-gray-400 text-xs uppercase mb-2">24h Low</h3>
                <p className="text-xl font-bold font-orbitron text-red-400">{symbol}{coinData.low_24h.toLocaleString()}</p>
            </div>
            <div className="glass-card p-6 text-center">
                <h3 className="text-gray-400 text-xs uppercase mb-2">Total Supply</h3>
                <p className="text-xl font-bold font-orbitron">{coinData.total_supply?.toLocaleString() || '∞'}</p>
            </div>
        </div>
    </div>
  );
};

export default CoinDetails;