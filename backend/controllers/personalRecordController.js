const PersonalRecord = require('../models/PersonalRecord');
const path = require('path');

exports.createRecord = async (req, res) => {
  try {
    const record = await PersonalRecord.create({
      user: req.user.id,
      type: req.body.type,
      data: req.body.data
    });
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data.' });
  }
};

exports.getRecords = async (req, res) => {
  try {
    const records = await PersonalRecord.find({ user: req.user.id });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.getRecordById = async (req, res) => {
  try {
    const record = await PersonalRecord.findOne({ _id: req.params.id, user: req.user.id });
    if (!record) return res.status(404).json({ message: 'Record not found.' });
    res.json(record);
  } catch (err) {
    res.status(404).json({ message: 'Record not found.' });
  }
};

exports.updateRecord = async (req, res) => {
  try {
    const record = await PersonalRecord.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { data: req.body.data, updatedAt: Date.now() },
      { new: true }
    );
    if (!record) return res.status(404).json({ message: 'Record not found.' });
    res.json(record);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data.' });
  }
};

exports.deleteRecord = async (req, res) => {
  try {
    const record = await PersonalRecord.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!record) return res.status(404).json({ message: 'Record not found.' });
    res.json({ message: 'Record deleted.' });
  } catch (err) {
    res.status(404).json({ message: 'Record not found.' });
  }
};

exports.uploadDocument = async (req, res) => {
  try {
    const record = await PersonalRecord.findOne({ _id: req.params.id, user: req.user.id });
    if (!record) return res.status(404).json({ message: 'Record not found.' });
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const apiBaseUrl = `${req.protocol}://${req.get('host')}`;
    record.documents.push({
      filename: req.file.filename,
      url: `${apiBaseUrl}/uploads/${req.file.filename}`,
      mimetype: req.file.mimetype,
      uploadedAt: new Date()
    });
    await record.save();
    res.json(record);
  } catch (err) {
    res.status(500).json({ message: 'File upload failed.' });
  }
};
