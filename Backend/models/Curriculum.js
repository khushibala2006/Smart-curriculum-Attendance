const mongoose = require("mongoose");

const curriculumSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  topics: [{ type: String }],
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

module.exports = mongoose.model("Curriculum", curriculumSchema);