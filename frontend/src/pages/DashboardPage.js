import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AddRecordModal from '../components/AddRecordModal';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [selectedType, setSelectedType] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const categories = [
    {
      title: 'Identity Documents',
      description: 'Aadhaar, PAN, Passport, etc.',
      icon: '🆔',
      type: 'identity',
    },
    {
      title: 'Financial Details',
      description: 'Bank accounts, cards, investments',
      icon: '💳',
      type: 'financial',
    },
    {
      title: 'Educational Records',
      description: '10th, Intermediate, Graduation',
      icon: '🎓',
      type: 'education',
    },
    {
      title: 'Documents & Files',
      description: 'PDFs, Images, and other files',
      icon: '📄',
      type: 'document',
    },
  ];

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-brand">
          <h1>Personal Information</h1>
        </div>
        <div className="navbar-menu">
          <span className="user-info">Welcome, {user?.email || 'User'}</span>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h2>Welcome to Your Personal Information</h2>
          <p>Secure storage for all your personal, financial, and educational information</p>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <div key={category.type} className="category-card-wrapper">
              <Link
                to={`/records?type=${category.type}`}
                className="category-card"
              >
                <div className="category-icon">{category.icon}</div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </Link>
              <button
                onClick={() => {
                  setSelectedType(category.type);
                  setShowModal(true);
                }}
                className="btn-add-record"
              >
                + Add
              </button>
            </div>
          ))}
        </div>

        <div className="quick-actions">
          <Link to="/records" className="btn-primary">
            View All Records
          </Link>
        </div>

        {showModal && selectedType && (
          <AddRecordModal
            recordType={selectedType}
            onClose={() => setShowModal(false)}
            onSuccess={() => navigate(`/records?type=${selectedType}`)}
          />
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
