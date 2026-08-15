const express = require('express');
const router = express.Router();
const {
  addToWishlist,
  removeFromWishlist,
  getMyWishlist
} = require('../controllers/wishlist.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/add/:productId', protect, addToWishlist);
router.delete('/remove/:productId', protect, removeFromWishlist);
router.get('/my-wishlist', protect, getMyWishlist);

module.exports = router;
