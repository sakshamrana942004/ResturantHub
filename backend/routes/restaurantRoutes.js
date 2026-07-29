const express = require('express');
const {
  getMyRestaurant,
  updateRestaurantSettings,
  uploadLogo,
  uploadBanner
} = require('../controllers/restaurantController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.use(protect);
router.use(authorize('restaurant_owner', 'admin'));

router
  .route('/my-restaurant')
  .get(getMyRestaurant)
  .put(updateRestaurantSettings);

router.put('/update', updateRestaurantSettings);
router.post('/upload-logo', upload.single('logo'), uploadLogo);
router.post('/upload-banner', upload.single('banner'), uploadBanner);

module.exports = router;
