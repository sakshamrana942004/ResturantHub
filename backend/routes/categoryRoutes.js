const express = require('express');
const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.use(protect);
router.use(authorize('restaurant_owner', 'admin'));

router
  .route('/')
  .get(getCategories)
  .post(upload.single('image'), createCategory);

router
  .route('/:id')
  .put(upload.single('image'), updateCategory)
  .delete(deleteCategory);

module.exports = router;
