const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Record = require('./models/Record');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Database Connection
mongoose.connect('mongodb://127.0.0.1:27017/LabExamDB')
  .then(() => console.log('Connected to local MongoDB database (LabExamDB)'))
  .catch(err => console.error('MongoDB connection error:', err));

// API Routes
// 1. POST /api/records to save data
app.post('/api/records', async (req, res) => {
  try {
    const { recordId, name, department } = req.body;
    const newRecord = new Record({ recordId, name, department });
    await newRecord.save();
    res.status(201).json(newRecord);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 2. GET /api/records to fetch all data
app.get('/api/records', async (req, res) => {
  try {
    const records = await Record.find();
    res.status(200).json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. DELETE /api/records/:id to delete a record by _id
app.delete('/api/records/:id', async (req, res) => {
  try {
    await Record.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Record deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
