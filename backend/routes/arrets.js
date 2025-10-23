const express = require('express');
const router = express.Router();
const {
  getAllArrets,
  getArret,
  createArret,
  updateArret,
  deleteArret,
  getArretStats
} = require('../controllers/arretController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getAllArrets)
  .post(createArret);

router.get('/stats/summary', getArretStats);

router.route('/:id')
  .get(getArret)
  .put(updateArret)
  .delete(authorize('admin', 'superviseur'), deleteArret);

module.exports = router;
