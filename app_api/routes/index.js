const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');

// GET trips list
router.get('/trips', tripsController.tripsList);

// GET single trip by code
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

module.exports = router;
