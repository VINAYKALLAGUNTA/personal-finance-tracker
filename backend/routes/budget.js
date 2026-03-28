const express = require('express');
const { getBudget, setBudget } = require('../controllers/budget');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.use(protect);

router
  .route('/')
  .get(getBudget)
  .post(setBudget);

module.exports = router;
