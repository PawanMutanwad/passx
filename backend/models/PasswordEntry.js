const mongoose = require("mongoose");

const EntrySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  username: String,
  passwordEncrypted: { type: String, required: true },
  notes: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("PasswordEntry", EntrySchema);
