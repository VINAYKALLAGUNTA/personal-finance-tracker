const express = require('express');
const {
  getTransactions,
  getSummary,
  addTransaction,
  updateTransaction,
  deleteTransaction
} = require('../controllers/transactions');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.use(protect);

// @route   GET /api/transactions/summary
router.get('/summary', getSummary);

router
  .route('/')
  .get(getTransactions)
  .post(addTransaction);

router
  .route('/:id')
  .put(updateTransaction)
  .delete(deleteTransaction);

module.exports = router;
