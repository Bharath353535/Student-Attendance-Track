const Fee = require("../models/Fee");
const Student = require("../models/Student");
const Notification = require("../models/Notification");

const DEFAULT_TOTAL_AMOUNT = 10000;

const ensureFeeRecordsForAllStudents = async () => {
  const students = await Student.find({}, "_id");
  if (!students.length) return;

  const studentIds = students.map((student) => student._id);

  const existingFees = await Fee.find(
    { studentId: { $in: studentIds } },
    "studentId"
  );

  const existingStudentIdSet = new Set(
    existingFees.map((fee) => String(fee.studentId))
  );

  const missingFees = studentIds
    .filter((studentId) => !existingStudentIdSet.has(String(studentId)))
    .map((studentId) => ({
      studentId,
      totalAmount: DEFAULT_TOTAL_AMOUNT,
      paidAmount: 0,
      dueDate: new Date()
    }));

  if (missingFees.length) {
    await Fee.insertMany(missingFees, { ordered: false });
  }

  const fees = await Fee.find();

  for (const fee of fees) {
    let shouldSave = false;

    if (!Number.isFinite(fee.totalAmount) || fee.totalAmount <= 0) {
      fee.totalAmount = DEFAULT_TOTAL_AMOUNT;
      shouldSave = true;
    }

    if (!Number.isFinite(fee.paidAmount) || fee.paidAmount < 0) {
      fee.paidAmount = 0;
      shouldSave = true;
    }

    if (fee.paidAmount > fee.totalAmount) {
      fee.paidAmount = fee.totalAmount;
      shouldSave = true;
    }

    if (!fee.dueDate) {
      fee.dueDate = new Date();
      shouldSave = true;
    }

    const computedDue = Math.max(fee.totalAmount - fee.paidAmount, 0);
    if (fee.dueAmount !== computedDue) {
      fee.dueAmount = computedDue;
      shouldSave = true;
    }

    if (shouldSave) {
      await fee.save();
    }
  }
};

exports.getFees = async (req, res) => {
  try {
    await ensureFeeRecordsForAllStudents();

    const fees = await Fee.find().populate("studentId", "name className");

    res.json({
      success: true,
      data: fees
    });
  } catch (err) {
    console.log("GET FEES ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.updateFee = async (req, res) => {
  try {
    const { studentId, totalAmount, paidAmount, dueDate, method } = req.body;

    if (!studentId) {
      return res.status(400).json({
        success: false,
        message: "studentId required"
      });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    const parsedTotalAmount =
      totalAmount !== undefined ? Number(totalAmount) : undefined;
    const parsedPaidAmount =
      paidAmount !== undefined ? Number(paidAmount) : undefined;

    if (
      (parsedTotalAmount !== undefined &&
        (Number.isNaN(parsedTotalAmount) || parsedTotalAmount < 0)) ||
      (parsedPaidAmount !== undefined &&
        (Number.isNaN(parsedPaidAmount) || parsedPaidAmount < 0))
    ) {
      return res.status(400).json({
        success: false,
        message: "totalAmount and paidAmount must be valid positive numbers"
      });
    }

    let fee = await Fee.findOne({ studentId });
    const previousPaidAmount = fee?.paidAmount || 0;

    if (fee) {
      fee.totalAmount = parsedTotalAmount ?? fee.totalAmount;
      fee.paidAmount = parsedPaidAmount ?? fee.paidAmount;
      fee.dueDate = dueDate ? new Date(dueDate) : fee.dueDate;

      if (
        parsedPaidAmount !== undefined &&
        parsedPaidAmount > previousPaidAmount
      ) {
        fee.paymentHistory.push({
          amount: parsedPaidAmount - previousPaidAmount,
          method: method || "cash"
        });
      }

      await fee.save();
    } else {
      fee = await Fee.create({
        studentId,
        totalAmount: parsedTotalAmount ?? DEFAULT_TOTAL_AMOUNT,
        paidAmount: parsedPaidAmount ?? 0,
        dueDate: dueDate ? new Date(dueDate) : new Date()
      });
    }

    if (fee.dueAmount > 0) {
      await Notification.create({
        title: "Fee Pending",
        message: `${student.name} has pending Rs.${fee.dueAmount}`,
        type: "fee",
        isGlobal: true
      });
    }

    res.json({
      success: true,
      message: "Fee updated successfully",
      data: fee
    });
  } catch (err) {
    console.log("FEE ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.ensureFeeRecordsForAllStudents = ensureFeeRecordsForAllStudents;
