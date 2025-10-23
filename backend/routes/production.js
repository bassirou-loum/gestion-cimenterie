const express = require('express');
const router = express.Router();
const {
  getAllProductions,
  getProduction,
  createProduction,
  updateProduction,
  deleteProduction,
  getProductionStats
} = require('../controllers/productionController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getAllProductions)
  .post(createProduction);

router.get('/stats/summary', getProductionStats);

router.route('/:id')
  .get(getProduction)
  .put(updateProduction)
  .delete(authorize('admin', 'superviseur'), deleteProduction);

module.exports = router;
