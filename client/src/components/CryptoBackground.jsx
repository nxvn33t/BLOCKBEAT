import React from 'react';
import { Bitcoin, CircleDollarSign, Activity, Wallet, TrendingUp } from 'lucide-react';

const CryptoBackground = () => {
  // We create an array of icons to float
  const icons = [
    { Icon: Bitcoin, size: 48, left: '10%', delay: '0s', duration: '15s' },
    { Icon: CircleDollarSign, size: 32, left: '25%', delay: '5s', duration: '12s' },
    { Icon: TrendingUp, size: 64, left: '40%', delay: '2s', duration: '18s' },
    { Icon: Activity, size: 40, left: '60%', delay: '8s', duration: '20s' },
    { Icon: Wallet, size: 56, left: '80%', delay: '1s', duration: '25s' },
    { Icon: Bitcoin, size: 32, left: '90%', delay: '12s', duration: '14s' },
    { Icon: CircleDollarSign, size: 48, left: '15%', delay: '7s', duration: '16s' },
    { Icon: TrendingUp, size: 36, left: '70%', delay: '15s', duration: '19s' },
  ];

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none -z-10">
      {/* Retain the blue gradient blob */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-darkBg to-black opacity-90"></div>
      
      {/* Floating Icons */}
      {icons.map((item, index) => (
        <div
          key={index}
          className="crypto-icon absolute text-neonBlue/20"
          style={{
            left: item.left,
            animationDelay: item.delay,
            animationDuration: item.duration,
          }}
        >
          <item.Icon size={item.size} />
        </div>
      ))}
      
      {/* Optional: A subtle grid overlay for a "digital" feel */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,18,0)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"></div>
    </div>
  );
};

export default CryptoBackground;