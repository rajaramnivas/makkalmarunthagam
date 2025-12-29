import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // API call to update profile would go here
    alert('Profile update functionality to be implemented with backend');
    setIsEditing(false);
  };

  return (
    <div className="profile-page">
      <h1>My Profile</h1>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="profile-basic-info">
              <h2>{user?.name}</h2>
              <p className="user-role">{user?.role === 'admin' ? 'Administrator' : 'Customer'}</p>
            </div>
          </div>

          <div className="profile-details">
            {isEditing ? (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="detail-row">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{user?.email}</span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">Phone:</span>
                  <span className="detail-value">{user?.phone || 'Not provided'}</span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">Account Type:</span>
                  <span className="detail-value">{user?.role === 'admin' ? 'Administrator' : 'Customer'}</span>
                </div>

                <button onClick={() => setIsEditing(true)} className="btn btn-primary">
                  Edit Profile
                </button>
              </>
            )}
          </div>
        </div>

        <div className="quick-links">
          <h3>Quick Links</h3>
          <a href="/orders" className="quick-link-card">
            <span>📦</span>
            <div>
              <h4>My Orders</h4>
              <p>Track and manage your orders</p>
            </div>
          </a>

          <a href="/cart" className="quick-link-card">
            <span>🛒</span>
            <div>
              <h4>Shopping Cart</h4>
              <p>View items in your cart</p>
            </div>
          </a>

          <a href="/products" className="quick-link-card">
            <span>🌿</span>
            <div>
              <h4>Browse Products</h4>
              <p>Explore our herbal products</p>
            </div>
          </a>

          {user?.role === 'admin' && (
            <a href="/admin" className="quick-link-card admin-card">
              <span>⚙️</span>
              <div>
                <h4>Admin Dashboard</h4>
                <p>Manage store and orders</p>
              </div>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
