const mongoose = require("mongoose");

const groupSchema = new mongoose.Schema({
  groupCode: String,
  members: [String],
  cart: Array,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Group", groupSchema);
