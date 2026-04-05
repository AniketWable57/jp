// pages/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCompanies: 0,
    totalJobs: 0,
    totalApplications: 0,
    activeJobs: 0,
    pendingApprovals: 0,
    reportedJobs: 0,
    revenue: 0
  });

  useEffect(() => {
    // Mock data for admin stats
    setStats({
      totalUsers: 1250,
      totalCompanies: 450,
      totalJobs: 875,
      totalApplications: 3420,
      activeJobs: 623,
      pendingApprovals: 28,
      reportedJobs: 12,
      revenue: 45600
    });
  }, []);

  const adminSections = [
    { title: "User Management", icon: "👥", link: "/users", description: "Manage all users and their roles", color: "#4CAF50" },
    { title: "Company Management", icon: "🏢", link: "/companies", description: "Approve and manage companies", color: "#2196F3" },
    { title: "Job Management", icon: "💼", link: "/jobs", description: "Review and moderate job listings", color: "#FF9800" },
    { title: "Categories", icon: "📂", link: "/categories", description: "Manage job categories", color: "#9C27B0" },
    { title: "Locations", icon: "📍", link: "/locations", description: "Manage job locations", color: "#F44336" },
    { title: "Skills", icon: "⚙️", link: "/skills", description: "Manage skills database", color: "#00BCD4" },
    { title: "Reports", icon: "📊", link: "/reports", description: "View platform analytics", color: "#795548" },
    { title: "Analytics", icon: "📈", link: "/analytics", description: "Detailed platform insights", color: "#607D8B" }
  ];

  return (
    <DashboardLayout>
      <div className="admin-dashboard">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <p>Welcome back, {user?.name}</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>{stats.totalUsers}</h3>
              <p>Total Users</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏢</div>
            <div className="stat-info">
              <h3>{stats.totalCompanies}</h3>
              <p>Companies</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💼</div>
            <div className="stat-info">
              <h3>{stats.totalJobs}</h3>
              <p>Total Jobs</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📝</div>
            <div className="stat-info">
              <h3>{stats.totalApplications}</h3>
              <p>Applications</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{stats.activeJobs}</h3>
              <p>Active Jobs</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h3>{stats.pendingApprovals}</h3>
              <p>Pending Approvals</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⚠️</div>
            <div className="stat-info">
              <h3>{stats.reportedJobs}</h3>
              <p>Reported Jobs</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>${stats.revenue.toLocaleString()}</h3>
              <p>Revenue (MTD)</p>
            </div>
          </div>
        </div>

        <div className="admin-sections">
          <h2>Admin Controls</h2>
          <div className="sections-grid">
            {adminSections.map((section, index) => (
              <Link to={section.link} key={index} className="admin-card" style={{ borderTopColor: section.color }}>
                <div className="admin-card-icon">{section.icon}</div>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="recent-activities">
          <h2>Recent Activities</h2>
          <div className="activities-list">
            <div className="activity-item">
              <div className="activity-icon">👤</div>
              <div className="activity-details">
                <p><strong>New user registered</strong> - John Doe (Job Seeker)</p>
                <small>2 minutes ago</small>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">💼</div>
              <div className="activity-details">
                <p><strong>New job posted</strong> - Senior Developer at TechCorp</p>
                <small>15 minutes ago</small>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">🏢</div>
              <div className="activity-details">
                <p><strong>Company awaiting approval</strong> - StartupHub Inc.</p>
                <small>1 hour ago</small>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">⚠️</div>
              <div className="activity-details">
                <p><strong>Job reported</strong> - Suspicious listing flagged</p>
                <small>2 hours ago</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;