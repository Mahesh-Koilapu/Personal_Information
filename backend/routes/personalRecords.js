const express = require('express');
const router = express.Router();
const personalRecordController = require('../controllers/personalRecordController');
const { protect } = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');

// File upload config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// CRUD routes
router.post('/', protect, personalRecordController.createRecord);
router.get('/', protect, personalRecordController.getRecords);
router.get('/:id', protect, personalRecordController.getRecordById);
router.put('/:id', protect, personalRecordController.updateRecord);
router.delete('/:id', protect, personalRecordController.deleteRecord);

// Document upload
router.post('/:id/upload', protect, upload.single('document'), personalRecordController.uploadDocument);

module.exports = router;
