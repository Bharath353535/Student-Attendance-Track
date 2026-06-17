const express = require('express');
const router = express.Router();
const parentController = require('../controllers/parentController');
const authMiddleware = require('../utils/authMiddleware');

router.get('/dashboard', authMiddleware, parentController.getDashboard);

module.exports = router;
