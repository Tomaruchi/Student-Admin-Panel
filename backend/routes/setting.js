// backend/routes/setting.js
const express = require('express');
const {
  getSettings,
  updateSettings,
} = require('../controllers/settingController');
const { protect } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, getSettings)
  .put(protect, checkRole(['Super Admin']), updateSettings);

module.exports = router;
