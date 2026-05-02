const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema(
  {
    bookTitle: {
      type: String,
      required: true,
      trim: true,
    },
    requestedBy: {
      type: String,
      default: 'Anonymous',
      trim: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Request', requestSchema);
