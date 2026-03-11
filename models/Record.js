const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema({
  recordId: { type: String, required: true },
  name: { type: String, required: true },
  department: { type: String, required: true }
});

module.exports = mongoose.model('Record', recordSchema);
