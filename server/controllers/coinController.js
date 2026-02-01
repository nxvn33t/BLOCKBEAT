const axios = require('axios');
const NodeCache = require('node-cache');

// Cache data for 60 seconds to avoid CoinGecko rate limits
const cache = new NodeCache({ stdTTL: 60 });

const getCoins = async (req, res) => {
  try {
    const cacheKey = 'market_data';
    const cachedData = cache.get(cacheKey);
    if (cachedData) return res.json(cachedData);

    const { data } = await axios.get(`${process.env.COINGECKO_API_URL}/coins/markets`, {
      params: {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: 50,
        page: 1,
        sparkline: true,
        price_change_percentage: '24h'
      }
    });

    cache.set(cacheKey, data);
    res.json(data);
  } catch (error) {
    console.error("API Error:", error.message);
    res.status(500).json({ message: 'Failed to fetch coin data' });
  }
};

const getRates = async (req, res) => {
    // Static fallback if API fails (approximate rates)
    const fallbackRates = { usd: 1, eur: 0.92, gbp: 0.79, inr: 83.12, jpy: 148.2, aud: 1.52, cad: 1.35, chf: 0.88, cny: 7.19, sgd: 1.34 };
    res.json(fallbackRates);
    // Note: Ideally, fetch this from an API like OpenExchangeRates for accuracy
};

module.exports = { getCoins, getRates };