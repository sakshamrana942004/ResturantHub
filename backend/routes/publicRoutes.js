const express = require('express');
const { getPublicRestaurantBySlug } = require('../controllers/publicController');

const router = express.Router();

router.get('/r/:slug', getPublicRestaurantBySlug);

module.exports = router;
