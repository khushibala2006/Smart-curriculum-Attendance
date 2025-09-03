const express = require("express");
const router = express.Router();
const Curriculum = require("../models/Curriculum");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Add new curriculum (teacher/admin only)
router.post("/", authMiddleware, roleMiddleware(["teacher","admin"]), async (req, res) => {
  try {
    const { subject, topics } = req.body;
    const curriculum = await Curriculum.create({ subject, topics, uploadedBy: req.user.id });
    res.json(curriculum);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// View all curriculum 
router.get("/", authMiddleware, async (req, res) => {
  try {
    const curriculum = await Curriculum.find();
    res.json(curriculum);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;