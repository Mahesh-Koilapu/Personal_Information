import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { recordService } from '../services/apiService';
import { useAuth } from '../context/AuthContext';

const RecordsPage = () => {
  const [records, setRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams] = useSearchParams();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const selectedType = searchParams.get('type');

  useEffect(() => {
    fetchRecords();
  }, []);

  useEffect(() => {
    if (selectedType) {
      setFilteredRecords(records.filter((r) => r.type === selectedType));
    } else {
      setFilteredRecords(records);
    }
  }, [records, selectedType]);

  const fetchRecords = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await recordService.getRecords();
      setRecords(response.data);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate('/login');
      } else {
        setError('Failed to load records');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;

    try {
      await recordService.deleteRecord(id);
      setRecords(records.filter((r) => r._id !== id));
    } catch (err) {
      setError('Failed to delete record');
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

  const getDisplayName = (record) => {
    const data = record.data || {};
    if (data.documentNumber) return `${data.documentType} - ${data.documentNumber}`;
    if (data.bankName && data.accountType) return `${data.bankName} - ${data.accountType}`;
    if (data.institution) return `${data.level} - ${data.institution}`;
    if (data.documentName) return data.documentName;
    return `${record.type} Record`;
  };

  return (
    <div className="records-container">
      <nav className="navbar">
        <Link to="/" className="navbar-brand">
          Personal Digital Vault
        </Link>
        <div className="navbar-menu">
          <Link to="/" className="btn-secondary">
            Dashboard
          </Link>
          <button onClick={() => {
            logout();
            navigate('/login');
          }} className="btn-logout">
            Logout
          </button>
        </div>
      </nav>

      <div className="records-content">
        <div className="records-header">
          <h2>
            {selectedType ? `${getTypeLabel(selectedType)} Records` : 'All Records'}
          </h2>
          {selectedType && (
            <Link to="/records" className="btn-secondary">
              View All
            </Link>
          )}
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading records...</div>
        ) : filteredRecords.length === 0 ? (
          <div className="empty-state">
            <p>No records found</p>
            <Link to="/" className="btn-primary">
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div className="records-list">
            {filteredRecords.map((record) => (
              <div key={record._id} className="record-item">
                <div className="record-icon">{getTypeIcon(record.type)}</div>
                <div className="record-info">
                  <h3>{getDisplayName(record)}</h3>
                  <p className="record-date">
                    Created: {new Date(record.createdAt).toLocaleDateString()}
                  </p>
                  {record.documents && record.documents.length > 0 && (
                    <p className="record-files">
                      📎 {record.documents.length} file{record.documents.length !== 1 ? 's' : ''} attached
                    </p>
                  )}
                </div>
                <div className="record-actions">
                  <Link to={`/records/${record._id}`} className="btn-primary">
                    View
                  </Link>
                  <button
                    onClick={() => handleDelete(record._id)}
                    className="btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecordsPage;
