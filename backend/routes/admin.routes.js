const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllOrders,
  getAllCustomers
} = require('../controllers/admin.controller');
const { protect } = require('../middleware/auth.middleware');
const { admin } = require('../middleware/admin.middleware');

router.get('/dashboard', protect, admin, getDashboardStats);
router.get('/orders', protect, admin, getAllOrders);
router.get('/customers', protect, admin, getAllCustomers);

module.exports = router;
