const express = require('express');
const { generateMenuItemAI } = require('../controllers/aiController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(authorize('restaurant_owner', 'admin'));

router.post('/generate-menu-item', generateMenuItemAI);

module.exports = router;
