import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, isJobSeeker, isCompany, isAdmin } = useAuth();

  if (isJobSeeker) {
    return <Navigate to="/job-seeker-dashboard" />;
  } else if (isCompany) {
    return <Navigate to="/company-dashboard" />;
  } else if (isAdmin) {
    return <Navigate to="/admin-dashboard" />;
  }

  return <Navigate to="/login" />;
};

export default Dashboard;