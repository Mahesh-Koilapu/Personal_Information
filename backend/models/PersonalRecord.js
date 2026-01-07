const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  url: { type: String, required: true },
  mimetype: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now }
}, { _id: false });

const PersonalRecordSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  type: {
    type: String,
    enum: [
      'identity', 'financial', 'education', 'document'
    ],
    required: true
  },
  data: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  documents: [DocumentSchema],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: { type: Date, default: Date.now }
});

PersonalRecordSchema.methods.toJSON = function () {
  const obj = this.toObject();
  if (obj.type === 'financial' && obj.data) {
    if (obj.data.accountNumber) {
      obj.data.accountNumber = '****' + obj.data.accountNumber.slice(-4);
    }
    if (obj.data.cardNumber) {
      obj.data.cardNumber = '****' + obj.data.cardNumber.slice(-4);
    }
  }
  return obj;
};

module.exports = mongoose.model('PersonalRecord', PersonalRecordSchema);
