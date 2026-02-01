const express = require('express');
const router = express.Router();
const { getCoins, getRates } = require('../controllers/coinController');

router.get('/', getCoins);
router.get('/rates', getRates);

module.exports = router;