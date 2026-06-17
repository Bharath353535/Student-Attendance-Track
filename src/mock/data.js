// ===== STUDENTS =====
export const students = Array.from({ length: 50 }, (_, i) => ({
  id: `s${i + 1}`,
  name: `Student ${i + 1}`,
  className: `${5 + Math.floor(i / 10)}A`,
  avatar: `https://i.pravatar.cc/150?img=${i + 1}`
}));

// ===== ATTENDANCE =====
export const attendance = students.map((s, i) => ({
  id: `a${i + 1}`,
  studentId: s.id,
  status: Math.random() > 0.3 ? "present" : "absent"
}));

// ===== FEES =====
export const fees = students.map((s, i) => {
  const total = 2000;
  const paid = Math.floor(Math.random() * 2000);
  return {
    id: `f${i + 1}`,
    studentId: s.id,
    totalAmount: total,
    paidAmount: paid,
    dueAmount: total - paid
  };
});

// ===== DASHBOARD =====
export const getDashboardData = () => {
  return {
    totalStudents: students.length,
    present: attendance.filter(a => a.status === "present").length,
    absent: attendance.filter(a => a.status === "absent").length,
    totalFees: fees.reduce((sum, f) => sum + f.totalAmount, 0),
    pendingFees: fees.reduce((sum, f) => sum + f.dueAmount, 0)
  };
};
export const notifications = Array.from({ length: 20 }, (_, i) => ({
  id: `n${i + 1}`,
  title: "School Update",
  message: i % 2 === 0 ? "Fees due reminder" : "Student present today",
  date: `2026-04-${(i % 30) + 1}`
}));