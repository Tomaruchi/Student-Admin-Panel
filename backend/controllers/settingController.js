// backend/controllers/settingController.js
const Setting = require('../models/Setting');

const getSettings = async (req, res) => {
  try {
    const settings = await Setting.findOne({});
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateSettings = async (req, res) => {
  try {
    let settings = await Setting.findOne({});
    
    if (settings) {
      settings = await Setting.findByIdAndUpdate(settings._id, req.body, {
        new: true,
        runValidators: true,
      });
    } else {
      settings = await Setting.create(req.body);
    }

    res.json(settings);
  } catch (error) {
    res.status(400).json({ message: 'Invalid settings data' });
  }
};

module.exports = {
  getSettings,
  updateSettings,
};
