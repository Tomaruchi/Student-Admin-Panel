// backend/models/Setting.js
const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
  instituteName: {
    type: String,
    required: true,
  },
  logo: {
    type: String,
    default: '',
  },
  contactInfo: {
    phone: String,
    email: String,
    address: String,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Setting', settingSchema);
