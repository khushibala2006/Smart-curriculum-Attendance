const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["student","teacher","admin"], default: "student" }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);

// 3️⃣ { timestamps: true }
// 	•	Meaning: Mongoose will automatically add two fields to your document:
// 	•	createdAt → when the document was created
// 	•	updatedAt → when the document was last updated
//If you try to save "manager", MongoDB will throw an error because it’s not in the enum.