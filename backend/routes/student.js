// backend/routes/student.js
const express = require('express');
const {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, getStudents)
  .post(protect, checkRole(['Super Admin', 'Teacher']), createStudent);

router.route('/:id')
  .put(protect, checkRole(['Super Admin', 'Teacher']), updateStudent)
  .delete(protect, checkRole(['Super Admin']), deleteStudent);

module.exports = router;
