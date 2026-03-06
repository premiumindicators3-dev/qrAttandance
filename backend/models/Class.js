const mongoose = require("mongoose");

const ClassSchema = new mongoose.Schema({
  subject: String,
  teacherId: mongoose.Schema.Types.ObjectId,
  qrToken: String,
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Class", ClassSchema);