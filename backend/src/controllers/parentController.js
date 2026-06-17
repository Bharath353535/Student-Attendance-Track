const Student = require('../models/Student');
const Attendance = require('../models/Attendance');
const Fee = require('../models/Fee');
const Notification = require('../models/Notification');

exports.getDashboard = async (req, res) => {
  try {
    const parentId = req.user.id;
    
    const students = await Student.find({ parentId });
    const studentIds = students.map(s => s._id);

    const attendances = await Attendance.find({ studentId: { $in: studentIds } });
    const presentCount = attendances.filter(a => a.status === 'Present').length;

    const fees = await Fee.find({ studentId: { $in: studentIds } });
    const totalFees = fees.reduce((sum, fee) => sum + fee.totalAmount, 0);
    const paidFees = fees.reduce((sum, fee) => sum + fee.paidAmount, 0);
    
    // Notifications overview
    const notices = await Notification.find().sort({ createdAt: -1 }).limit(5);

    res.json({
      students,
      attendanceCount: presentCount,
      feesDue: totalFees - paidFees,
      totalFees,
      paidAmount: paidFees,
      notices,
      attendances // array of dates
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
