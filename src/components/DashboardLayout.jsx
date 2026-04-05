// components/DashboardLayout.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = ({ children }) => {
  const { user, logout, isJobSeeker, isCompany, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavigationItems = () => {
    if (isJobSeeker) {
      return [
        { path: '/job-seeker-dashboard', label: 'Dashboard', icon: '🏠' },
        { path: '/jobs', label: 'Browse Jobs', icon: '🔍' },
        { path: '/my-applications', label: 'My Applications', icon: '📝' },
        { path: '/saved-jobs', label: 'Saved Jobs', icon: '⭐' },
        { path: '/resume-builder', label: 'Resume Builder', icon: '📄' },
        { path: '/job-alerts', label: 'Job Alerts', icon: '🔔' },
        { path: '/messages', label: 'Messages', icon: '💬' },
        { path: '/profile', label: 'Profile', icon: '👤' },
        { path: '/settings', label: 'Settings', icon: '⚙️' }
      ];
    } else if (isCompany) {
      return [
        { path: '/company-dashboard', label: 'Dashboard', icon: '🏠' },
        { path: '/post-job', label: 'Post Job', icon: '➕' },
        { path: '/jobs', label: 'My Jobs', icon: '💼' },
        { path: '/applicants', label: 'Applicants', icon: '👥' },
        { path: '/messages', label: 'Messages', icon: '💬' },
        { path: '/company-profile', label: 'Company Profile', icon: '🏢' },
        { path: '/settings', label: 'Settings', icon: '⚙️' }
      ];
    } else if (isAdmin) {
      return [
        { path: '/admin-dashboard', label: 'Dashboard', icon: '🏠' },
        { path: '/users', label: 'Users', icon: '👥' },
        { path: '/companies', label: 'Companies', icon: '🏢' },
        { path: '/jobs', label: 'Jobs', icon: '💼' },
        { path: '/categories', label: 'Categories', icon: '📂' },
        { path: '/reports', label: 'Reports', icon: '📊' },
        { path: '/analytics', label: 'Analytics', icon: '📈' },
        { path: '/admin-settings', label: 'Settings', icon: '⚙️' }
      ];
    }
    return [];
  };

  const navigationItems = getNavigationItems();

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2></h2>
          <p>{user?.role === 'jobseeker' ? 'Job Seeker' : user?.role === 'company' ? 'Company' : 'Admin'}</p>
        </div>
        <nav className="sidebar-nav">
          {navigationItems.map((item, index) => (
            <Link to={item.path} key={index} className="nav-item">
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            🚪 Logout
          </button>
        </div>
      </aside>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;