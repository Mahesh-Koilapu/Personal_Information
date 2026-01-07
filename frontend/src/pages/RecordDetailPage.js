import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { recordService } from '../services/apiService';
import { useAuth } from '../context/AuthContext';

const RecordDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchRecord();
  }, [id]);

  const fetchRecord = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await recordService.getRecordById(id);
      setRecord(response.data);
      setEditData(response.data.data || {});
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate('/login');
      } else {
        setError('Failed to load record');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    try {
      const response = await recordService.updateRecord(id, editData);
      setRecord(response.data);
      setIsEditing(false);
      setError('');
    } catch (err) {
      setError('Failed to update record');
    }
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    try {
      const response = await recordService.uploadDocument(id, file);
      setRecord(response.data);
      setFile(null);
    } catch (err) {
      setError('File upload failed');
    } finally {
      setUploading(false);
    }
  };

  const getTypeIcon = (type) => {
    const icons = {
      identity: '🆔',
      financial: '💳',
      education: '🎓',
      document: '📄',
    };
    return icons[type] || '📝';
  };

  const getTypeLabel = (type) => {
    const labels = {
      identity: 'Identity',
      financial: 'Financial',
      education: 'Education',
      document: 'Document',
    };
    return labels[type] || type;
  };

  const getFileIcon = (filename) => {
    if (filename.endsWith('.pdf')) return '📕';
    if (filename.match(/\.(jpg|jpeg|png|gif)$/i)) return '🖼️';
    if (filename.match(/\.(doc|docx)$/i)) return '📄';
    return '📎';
  };

  const getFileUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }
    const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
    const baseUrl = apiUrl.replace('/api', '');
    return `${baseUrl}${url.startsWith('/') ? url : '/' + url}`;
  };

  if (loading) return <div className="loading-page">Loading...</div>;

  return (
    <div className="record-detail-container">
      <nav className="navbar">
        <Link to="/" className="navbar-brand">
          Personal Digital Vault
        </Link>
        <div className="navbar-menu">
          <Link to="/records" className="btn-secondary">
            Back to Records
          </Link>
          <button onClick={() => {
            logout();
            navigate('/login');
          }} className="btn-logout">
            Logout
          </button>
        </div>
      </nav>

      <div className="record-detail-content">
        {error && <div className="error-message">{error}</div>}

        {record && (
          <div className="record-detail-card">
            <div className="record-header">
              <div className="record-title">
                <span className="record-icon">{getTypeIcon(record.type)}</span>
                <h2>{getTypeLabel(record.type)} Record</h2>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="btn-primary"
              >
                {isEditing ? 'Cancel' : 'Edit'}
              </button>
            </div>

            <div className="record-meta">
              <p>Created: {new Date(record.createdAt).toLocaleString()}</p>
              <p>Updated: {new Date(record.updatedAt).toLocaleString()}</p>
            </div>

            <div className="record-data">
              <h3>Details</h3>
              {isEditing ? (
                <div className="edit-form">
                  {Object.entries(editData).map(([key, value]) => (
                    <div key={key} className="form-group">
                      <label htmlFor={key}>{key}</label>
                      <input
                        id={key}
                        type="text"
                        value={value}
                        onChange={(e) =>
                          setEditData({ ...editData, [key]: e.target.value })
                        }
                      />
                    </div>
                  ))}
                  <button onClick={handleUpdate} className="btn-primary">
                    Save Changes
                  </button>
                </div>
              ) : (
                <div className="data-display">
                  {Object.entries(record.data || {}).map(([key, value]) => (
                    <div key={key} className="data-row">
                      <span className="data-key">{key}:</span>
                      <span className="data-value">{String(value)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {record.documents && record.documents.length > 0 && (
              <div className="documents-section">
                <h3>📎 Attached Documents ({record.documents.length})</h3>
                <div className="documents-list">
                  {record.documents.map((doc, idx) => (
                    <div key={idx} className="document-item">
                      <div className="document-icon">{getFileIcon(doc.filename)}</div>
                      <div className="document-details">
                        <a
                          href={getFileUrl(doc.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="document-link"
                          download
                        >
                          {doc.filename}
                        </a>
                        <p className="document-date">
                          {new Date(doc.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="upload-section">
              <h3>📤 Upload Additional Document</h3>
              <form onSubmit={handleFileUpload} className="upload-form">
                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  disabled={uploading}
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                />
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={!file || uploading}
                >
                  {uploading ? 'Uploading...' : 'Upload'}
                </button>
              </form>
              {file && <p className="file-info" style={{ marginTop: '10px' }}>Selected: {file.name}</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecordDetailPage;
