import React, { useState } from 'react';
import { recordService } from '../services/apiService';

const AddRecordModal = ({ recordType, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({});
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const formFields = {
    identity: [
      { name: 'documentType', label: 'Document Type', placeholder: 'Aadhaar/PAN/Passport' },
      { name: 'documentNumber', label: 'Document Number', placeholder: 'Enter number' },
      { name: 'fullName', label: 'Full Name', placeholder: 'Your full name' },
      { name: 'dateOfBirth', label: 'Date of Birth', type: 'date' },
    ],
    financial: [
      { name: 'accountType', label: 'Account Type', placeholder: 'Savings/Current/Credit Card' },
      { name: 'bankName', label: 'Bank Name', placeholder: 'e.g., HDFC, ICICI' },
      { name: 'accountNumber', label: 'Account Number', placeholder: '****' },
      { name: 'ifscCode', label: 'IFSC Code', placeholder: 'Bank IFSC code' },
      { name: 'accountHolder', label: 'Account Holder', placeholder: 'Name on account' },
    ],
    education: [
      { name: 'level', label: 'Education Level', placeholder: '10th/12th/Graduation/Masters' },
      { name: 'institution', label: 'Institution Name', placeholder: 'School/College name' },
      { name: 'board', label: 'Board/University', placeholder: 'e.g., CBSE, University' },
      { name: 'yearOfPassing', label: 'Year of Passing', type: 'number', placeholder: '2020' },
      { name: 'percentageOrGrade', label: 'Percentage/Grade', placeholder: '85.5 / A+' },
    ],
    document: [
      { name: 'documentName', label: 'Document Name', placeholder: 'e.g., Insurance Policy' },
      { name: 'documentType', label: 'Type', placeholder: 'Insurance/Loan/Contract' },
      { name: 'issuedDate', label: 'Issued Date', type: 'date' },
      { name: 'expiryDate', label: 'Expiry Date (Optional)', type: 'date' },
    ],
  };

  const labels = {
    identity: '🆔 Identity Document',
    financial: '💳 Financial Account',
    education: '🎓 Education Record',
    document: '📄 Document',
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await recordService.createRecord(recordType, formData);
      const recordId = response.data._id;

      if (file) {
        await recordService.uploadDocument(recordId, file);
      }

      setFormData({});
      setFile(null);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create record');
    } finally {
      setLoading(false);
    }
  };

  const fields = formFields[recordType] || [];

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{labels[recordType]}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="add-record-form">
          {fields.map((field) => (
            <div key={field.name} className="form-group">
              <label htmlFor={field.name}>{field.label}</label>
              <input
                id={field.name}
                name={field.name}
                type={field.type || 'text'}
                placeholder={field.placeholder}
                value={formData[field.name] || ''}
                onChange={handleInputChange}
                disabled={loading}
                required
              />
            </div>
          ))}

          <div className="form-group">
            <label htmlFor="file">Upload File (Optional)</label>
            <input
              id="file"
              name="file"
              type="file"
              onChange={handleFileChange}
              disabled={loading}
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
            />
            {file && <p className="file-info">Selected: {file.name}</p>}
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-secondary" disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Record'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRecordModal;
