const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.get('/dashboard', adminController.getDashboard);
router.get('/students', adminController.getStudents);
router.post('/attendance', adminController.markAttendance);
router.get('/fees', adminController.getFees);
router.post('/notifications', adminController.sendNotification);

module.exports = router;
