const express = require('express');
const router = express.Router();
const { generateReply } = require('../controllers/ai.controller');

router.post('/chat', generateReply);

module.exports = router;