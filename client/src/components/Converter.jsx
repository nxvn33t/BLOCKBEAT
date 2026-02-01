import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useApp } from '../context/AppContext';
import { ArrowRightLeft } from 'lucide-react';

const Converter = () => {
  const { currency, symbol } = useApp();
  const [amount, setAmount] = useState(1);
  const [cryptoId, setCryptoId] = useState('bitcoin');
  const [result, setResult] = useState(0);
  const [coinPrice, setCoinPrice] = useState(0);

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/coins/markets?vs_currency=${currency}&ids=${cryptoId}`);
        if(data[0]) {
          setCoinPrice(data[0].current_price);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchPrice();
  }, [cryptoId, currency]);

  useEffect(() => {
    setResult(amount * coinPrice);
  }, [amount, coinPrice]);

  return (
    <div className="glass-card p-8 max-w-2xl mx-auto mt-20 border-neonBlue/30 relative">
        <h2 className="text-2xl font-orbitron font-bold mb-6 text-center">Crypto <span className="text-neonBlue">Converter</span></h2>
        
        <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="flex-1 w-full">
                <label className="text-xs text-gray-400 mb-1 block">Amount</label>
                <input 
                    type="number" 
                    value={amount} 
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-neonBlue outline-none"
                />
            </div>

            <div className="flex-1 w-full">
                <label className="text-xs text-gray-400 mb-1 block">Coin</label>
                <select 
                    value={cryptoId}
                    onChange={(e) => setCryptoId(e.target.value)}
                    className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-neonBlue outline-none"
                >
                    <option value="bitcoin">Bitcoin (BTC)</option>
                    <option value="ethereum">Ethereum (ETH)</option>
                    <option value="solana">Solana (SOL)</option>
                    <option value="dogecoin">Dogecoin (DOGE)</option>
                </select>
            </div>

            <ArrowRightLeft className="hidden md:block text-neonPurple mt-6" />

            <div className="flex-1 w-full">
                <label className="text-xs text-gray-400 mb-1 block">In {currency.toUpperCase()}</label>
                <div className="w-full bg-neonBlue/10 border border-neonBlue/50 rounded-lg p-3 text-neonBlue font-bold text-center">
                    {symbol} {result.toLocaleString()}
                </div>
            </div>
        </div>
    </div>
  );
};

export default Converter;