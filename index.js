const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const Lead = require('./models/Lead');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Database connected!"))
  .catch((err) => console.log("❌ Connection error:", err));

// Route to get all leads
app.get('/api/leads', async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  res.json(leads);
});

// Route to update a lead
app.patch('/api/leads/:id', async (req, res) => {
  const updatedLead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedLead);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));