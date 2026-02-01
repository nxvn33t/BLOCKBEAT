const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- NEW CACHE STRUCTURE ---
// We now store data separately for each currency:
// marketCache = {
//    usd: { data: [...], lastFetch: 12345678 },
//    inr: { data: [...], lastFetch: 12345678 }
// }
let marketCache = {};

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crypto-neon')
  .then(() => console.log('MongoDB Connected: 127.0.0.1'))
  .catch(err => console.log('MongoDB Error:', err));

app.get('/api/coins/markets', async (req, res) => {
  const { vs_currency = 'usd', ids, per_page = 100 } = req.query;
  const currency = vs_currency.toLowerCase(); // Ensure 'USD' and 'usd' are treated same
  const now = Date.now();

  // 1. CHECK CACHE FOR *THIS SPECIFIC CURRENCY*
  if (marketCache[currency] && marketCache[currency].data && (now - marketCache[currency].lastFetch < 60000)) {
    
    // A. Specific Coin Check
    if (ids) {
      const cachedCoin = marketCache[currency].data.find(coin => coin.id === ids);
      if (cachedCoin) {
        console.log(`Serving ${ids} in ${currency.toUpperCase()} from Cache`);
        return res.json([cachedCoin]);
      }
    } 
    // B. Full List Check
    else {
      console.log(`Serving full list in ${currency.toUpperCase()} from Cache`); 
      return res.json(marketCache[currency].data);
    }
  }

  // 2. FETCH FROM API (If cache for this currency is missing/old)
  try {
    let url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=${per_page}&page=1&sparkline=false`;
    if (ids) url += `&ids=${ids}`;

    console.log(`Fetching fresh ${currency.toUpperCase()} data from CoinGecko...`);
    const response = await axios.get(url);

    // 3. SAVE TO SPECIFIC CURRENCY CACHE
    // Only cache if it's the full list (not a search for one specific coin)
    if (!ids) {
      marketCache[currency] = {
        data: response.data,
        lastFetch: now
      };
    }

    res.json(response.data);

  } catch (error) {
    console.error('API Error:', error.code || error.message);
    
    // 4. FAIL-SAFE: Return old data for this currency if available
    if (marketCache[currency] && marketCache[currency].data) {
      console.log(`API Failed. Serving stale ${currency.toUpperCase()} data.`);
      if (ids) {
         const cachedCoin = marketCache[currency].data.find(coin => coin.id === ids);
         if (cachedCoin) return res.json([cachedCoin]);
      } else {
         return res.json(marketCache[currency].data);
      }
    }

    res.status(500).json({ message: "Server Error: Could not fetch coin data." });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));