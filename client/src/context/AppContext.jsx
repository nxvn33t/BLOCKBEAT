import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currency, setCurrency] = useState('usd');
  const [symbol, setSymbol] = useState('$');
  // Load watchlist from local storage or start empty
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('watchlist');
    return saved ? JSON.parse(saved) : [];
  });

  const currencies = ['usd', 'eur', 'gbp', 'inr', 'jpy', 'aud', 'cad'];

  useEffect(() => {
    if (currency === 'usd') setSymbol('$');
    else if (currency === 'eur') setSymbol('€');
    else if (currency === 'inr') setSymbol('₹');
    else if (currency === 'gbp') setSymbol('£');
    else setSymbol(currency.toUpperCase());
  }, [currency]);

  // Save watchlist whenever it changes
  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  const toggleWatchlist = (coinId) => {
    if (watchlist.includes(coinId)) {
      setWatchlist(watchlist.filter(id => id !== coinId));
    } else {
      setWatchlist([...watchlist, coinId]);
    }
  };

  const formatPrice = (price) => {
    if (!price) return `${symbol}0.00`;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.toUpperCase()
    }).format(price);
  };

  return (
    <AppContext.Provider value={{ 
      currency, 
      setCurrency, 
      symbol, 
      currencies, 
      formatPrice,
      watchlist,
      toggleWatchlist
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);