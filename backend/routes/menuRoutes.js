const express = require('express');
const {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
} = require('../controllers/menuController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.use(protect);
router.use(authorize('restaurant_owner', 'admin'));

router
  .route('/')
  .get(getMenuItems)
  .post(upload.array('images', 5), createMenuItem);

router
  .route('/:id')
  .put(upload.array('images', 5), updateMenuItem)
  .delete(deleteMenuItem);

module.exports = router;
