const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const Feedback = require('../models/Feedback');

router.post('/', [
  check('name', 'Name is required').not().isEmpty(),
  check('email', 'Valid email required').isEmail(),
  check('message', 'Message is required').not().isEmpty()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { name, email, message } = req.body;
    const newFeedback = await Feedback.create({ name, email, message });
    res.status(201).json(newFeedback);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;