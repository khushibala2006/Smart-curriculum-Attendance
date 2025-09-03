const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Mark attendance (teacher only)
router.post("/", authMiddleware, roleMiddleware(["teacher"]), async (req, res) => {
  try {
    const { studentId, subject, status } = req.body;
    const attendance = await Attendance.create({ student: studentId, subject, status });
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// View attendance (student can view only their own)
router.get("/", authMiddleware, async (req, res) => {
  try {
    const query = req.user.role === "student" ? { student: req.user.id } : {};
    const records = await Attendance.find(query).populate("student", "name email");//eplaces the student ObjectId with actual student info (name and email).
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;