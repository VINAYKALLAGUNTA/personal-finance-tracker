const express = require('express');
const {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categories');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.use(protect);

router
  .route('/')
  .get(getCategories)
  .post(addCategory);

router
  .route('/:id')
  .put(updateCategory)
  .delete(deleteCategory);

module.exports = router;
