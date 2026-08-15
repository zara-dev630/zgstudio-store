const express = require('express');
const router = express.Router();
const {
  addReview,
  getProductReviews,
  updateReview,
  deleteReview
} = require('../controllers/review.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/', protect, addReview);
router.get('/product/:productId', getProductReviews);
router.put('/:id', protect, updateReview);
router.delete('/:id', protect, deleteReview);

module.exports = router;
