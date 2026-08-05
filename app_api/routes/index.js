const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');

// GET trips list
router.get('/trips', tripsController.tripsList);

// GET single trip by code
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// POST new trip
router.post('/trips', tripsController.tripsAddTrip);

// PUT update trip
router.put('/trips/:tripCode', tripsController.tripsUpdateTrip);

// DELETE trip
router.delete('/trips/:tripCode', tripsController.tripsDeleteTrip);

module.exports = router;
