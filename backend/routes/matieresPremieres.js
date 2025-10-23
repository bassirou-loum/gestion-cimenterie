const express = require('express');
const router = express.Router();
const {
  getAllMatieresPremieres,
  getMatieresPremiere,
  createMatieresPremiere,
  updateMatieresPremiere,
  deleteMatieresPremiere,
  getStockAlerts,
  updateStock
} = require('../controllers/matieresPremiereController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getAllMatieresPremieres)
  .post(authorize('admin', 'superviseur'), createMatieresPremiere);

router.get('/alerts/stock', getStockAlerts);

router.route('/:id')
  .get(getMatieresPremiere)
  .put(updateMatieresPremiere)
  .delete(authorize('admin'), deleteMatieresPremiere);

router.post('/:id/stock', updateStock);

module.exports = router;
