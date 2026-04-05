// pages/JobSeekerDashboard.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import DashboardLayout from '../components/DashboardLayout';

const JobSeekerDashboard = () => {
  const { user } = useAuth();
  const { getJobs, applications, savedJobs } = useJobs();
  const [recentJobs, setRecentJobs] = useState([]);
  const [stats, setStats] = useState({
    applicationsSent: 0,
    interviewsScheduled: 0,
    savedJobsCount: 0,
    profileViews: 0
  });


  

  useEffect(() => {
    const allJobs = getJobs();
    setRecentJobs(allJobs.slice(0, 5));
    
    // Calculate stats
    const applicationsSent = applications.length;
    const interviewsScheduled = applications.filter(app => app.status === 'interview').length;
    const savedJobsCount = savedJobs.length;
    
    setStats({
      applicationsSent,
      interviewsScheduled,
      savedJobsCount,
      profileViews: 124
    });
  }, [applications, savedJobs]);

  const quickActions = [
    { icon: "🔍", title: "Browse Jobs", link: "/jobs", color: "#4CAF50" },
    { icon: "📝", title: "My Applications", link: "/my-applications", color: "#2196F3" },
    { icon: "💼", title: "Saved Jobs", link: "/saved-jobs", color: "#FF9800" },
    { icon: "📄", title: "Build Resume", link: "/resume-builder", color: "#9C27B0" },
    { icon: "🔔", title: "Job Alerts", link: "/job-alerts", color: "#F44336" },
    { icon: "💬", title: "Messages", link: "/messages", color: "#00BCD4" }
  ];

  return (
    <DashboardLayout>
      <div className="dashboard">
        <div className="welcome-section">
          <h1>Welcome back, {user?.name}!</h1>
          <p>Your next career opportunity awaits</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>{stats.applicationsSent}</h3>
              <p>Applications Sent</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-info">
              <h3>{stats.interviewsScheduled}</h3>
              <p>Interviews Scheduled</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-info">
              <h3>{stats.savedJobsCount}</h3>
              <p>Saved Jobs</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👁️</div>
            <div className="stat-info">
              <h3>{stats.profileViews}</h3>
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
            <h2>Recent Job Opportunities</h2>
            <Link to="/jobs" className="view-all">View All →</Link>
          </div>
          <div className="jobs-list">
            {recentJobs.map(job => (
              <div key={job.id} className="job-card">
                <div className="job-header">
                  <h3>{job.title}</h3>
                  <span className="job-type">{job.type}</span>
                </div>
                <div className="job-company">{job.company}</div>
                <div className="job-details">
                  <span>📍 {job.location}</span>
                  <span>💰 {job.salary}</span>
                  <span>⏰ {job.experience}</span>
                </div>
                <Link to={`/jobs/${job.id}`} className="btn-secondary">View Details</Link>
              </div>
            ))}
          </div>
        </div>

        <div className="recommendations">
          <h2>Recommended for You</h2>
          <div className="recommendations-grid">
            <div className="recommendation-card">
              <h4>Complete Your Profile</h4>
              <p>Add your skills and experience to get better job matches</p>
              <Link to="/profile" className="btn-link">Update Profile →</Link>
            </div>
            <div className="recommendation-card">
              <h4>Resume Review</h4>
              <p>Get your resume reviewed by experts for free</p>
              <Link to="/resume-builder" className="btn-link">Upload Resume →</Link>
            </div>
            <div className="recommendation-card">
              <h4>Career Advice</h4>
              <p>Read our latest articles on career growth</p>
              <Link to="/career-advice" className="btn-link">Read Articles →</Link>
            </div>
          </div>
        </div>
            
      </div>
      
    </DashboardLayout>
  );
};

export default JobSeekerDashboard;