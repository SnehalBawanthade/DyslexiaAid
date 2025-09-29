const mongoose = require('mongoose');

const PracticeSessionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['letter', 'number'],
    required: true
  },
  character: {
    type: String,
    required: true
  },
  accuracy: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  feedback: {
    type: String,
    enum: ['excellent', 'good', 'needs_practice'],
    required: true
  },
  drawingData: {
    type: String, // Base64 encoded drawing data
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('PracticeSession', PracticeSessionSchema); 