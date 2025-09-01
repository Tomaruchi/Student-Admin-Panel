// backend/routes/staff.js
const express = require('express');
const {
  getStaff,
  createStaff,
  updateStaff,
  deleteStaff,
} = require('../controllers/staffController');
const { protect } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, getStaff)
  .post(protect, checkRole(['Super Admin']), createStaff);

router.route('/:id')
  .put(protect, checkRole(['Super Admin']), updateStaff)
  .delete(protect, checkRole(['Super Admin']), deleteStaff);

module.exports = router;
