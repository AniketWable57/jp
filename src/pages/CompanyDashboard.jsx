import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import DashboardLayout from '../components/DashboardLayout';

const CompanyDashboard = () => {
  const { user } = useAuth();
  const { jobs } = useJobs();
  const [companyJobs, setCompanyJobs] = useState([]);
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplications: 0,
    activeJobs: 0,
    views: 0
  });

  useEffect(() => {
    const myJobs = jobs.filter(job => job.company === user?.name);
    setCompanyJobs(myJobs.slice(0, 5));
    
    setStats({
      totalJobs: myJobs.length,
      totalApplications: Math.floor(Math.random() * 100),
      activeJobs: myJobs.filter(job => job.type !== 'Closed').length,
      views: Math.floor(Math.random() * 500)
    });
  }, [jobs, user]);

  const quickActions = [
    { icon: "➕", title: "Post New Job", link: "/post-job", color: "#4CAF50" },
    { icon: "📋", title: "View All Jobs", link: "/jobs", color: "#2196F3" },
    { icon: "👥", title: "View Applicants", link: "/applicants", color: "#FF9800" },
    { icon: "🏢", title: "Company Profile", link: "/company-profile", color: "#9C27B0" },
    { icon: "💬", title: "Messages", link: "/messages", color: "#F44336" },
    { icon: "📊", title: "Analytics", link: "/analytics", color: "#00BCD4" }
  ];

  return (
    <DashboardLayout>
      <div className="dashboard">
        <div className="welcome-section">
          <h1>Welcome back, {user?.name}!</h1>
          <p>Manage your job postings and find the best talent</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">💼</div>
            <div className="stat-info">
              <h3>{stats.totalJobs}</h3>
              <p>Total Jobs Posted</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📝</div>
            <div className="stat-info">
              <h3>{stats.totalApplications}</h3>
              <p>Total Applications</p>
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
            <div className="stat-icon">👁️</div>
            <div className="stat-info">
              <h3>{stats.views}</h3>
              <p>Profile Views</p>
            </div>
          </div>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            {quickActions.map((action, index) => (
              <Link to={action.link} key={index} className="action-card" style={{ borderTopColor: action.color }}>
                <div className="action-icon">{action.icon}</div>
                <h3>{action.title}</h3>
              </Link>
            ))}
          </div>
        </div>

        <div className="recent-jobs">
          <div className="section-header">
            <h2>Your Recent Jobs</h2>
            <Link to="/jobs" className="view-all">View All →</Link>
          </div>
          <div className="jobs-list">
            {companyJobs.length === 0 ? (
              <div className="job-card">No jobs posted yet. <Link to="/post-job">Post your first job!</Link></div>
            ) : (
              companyJobs.map(job => (
                <div key={job.id} className="job-card">
                  <div className="job-header">
                    <h3>{job.title}</h3>
                    <span className="job-type">{job.type}</span>
                  </div>
                  <div className="job-details">
                    <span>📍 {job.location}</span>
                    <span>💰 {job.salary}</span>
                    <span>📅 Posted: {job.posted}</span>
                  </div>
                  <div className="job-actions">
                    <Link to={`/edit-job/${job.id}`} className="btn-secondary">Edit</Link>
                    <Link to={`/applicants/${job.id}`} className="btn-secondary">View Applicants</Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CompanyDashboard;