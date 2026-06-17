const Student = require('../models/Student');
const Attendance = require('../models/Attendance');
const Fee = require('../models/Fee');
const Notification = require('../models/Notification');

exports.getDashboard = async (req, res) => {
  try {
    const studentCount = await Student.countDocuments();
    
    const today = new Date().toISOString().split('T')[0];
    const presentCount = await Attendance.countDocuments({ date: today, status: 'Present' });

    const fees = await Fee.find();
    const totalFees = fees.reduce((sum, fee) => sum + fee.totalAmount, 0);
    const paidFees = fees.reduce((sum, fee) => sum + fee.paidAmount, 0);
    const pendingFees = fees.filter(fee => fee.paidAmount < fee.totalAmount).length;

    res.json({
      totalStudents: studentCount,
      presentToday: presentCount,
      totalFees: totalFees,
      pendingFeesCount: pendingFees
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find().populate('parentId', 'username');
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.markAttendance = async (req, res) => {
  try {
    const { studentId, date, status } = req.body;
    
    // Upsert attendance for that date
    const attendance = await Attendance.findOneAndUpdate(
      { studentId, date },
      { status },
      { new: true, upsert: true }
    );
    res.json({ message: 'Attendance saved', attendance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getFees = async (req, res) => {
  try {
    const fees = await Fee.find().populate('studentId', 'name className');
    res.json(fees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.sendNotification = async (req, res) => {
  try {
    const { title, message } = req.body;
    const date = new Date().toISOString().split('T')[0]; // simple format
    const notif = await Notification.create({ title, message, date });
    // TODO: implement firebase-admin actual push broadcast here
    res.json({ message: 'Notification sent', notif });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
