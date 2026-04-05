// pages/JobListings.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import DashboardLayout from '../components/DashboardLayout';

const JobListings = () => {
  const { jobs, getJobs, filters, setFilters, saveJob, unsaveJob, isJobSaved } = useJobs();
  const [showFilters, setShowFilters] = useState(false);
  
  const categories = ["All", "Software Development", "Frontend", "Backend", "Full Stack", "DevOps", "Marketing", "Sales", "Design", "HR"];
  const locations = ["All", "New York", "San Francisco", "Austin", "Remote", "Chicago", "Seattle"];
  const jobTypes = ["All", "Full-time", "Part-time", "Contract", "Remote"];

  useEffect(() => {
    getJobs(filters);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value === 'All' ? '' : value });
  };

  const handleSaveJob = (jobId, e) => {
    e.preventDefault();
    if (isJobSaved(jobId)) {
      unsaveJob(jobId);
    } else {
      saveJob(jobId);
    }
  };

  return (
    <DashboardLayout>
      <div className="job-listings-page">
        <div className="page-header">
          <h1>Browse Jobs</h1>
          <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}>
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        {showFilters && (
          <div className="filters-section">
            <div className="filter-group">
              <label>Keyword</label>
              <input
                type="text"
                placeholder="Job title or company"
                value={filters.keyword}
                onChange={(e) => handleFilterChange('keyword', e.target.value)}
              />
            </div>
            <div className="filter-group">
              <label>Category</label>
              <select value={filters.category || 'All'} onChange={(e) => handleFilterChange('category', e.target.value)}>
                {categories.map(cat => <option key={cat}>{cat}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label>Location</label>
              <select value={filters.location || 'All'} onChange={(e) => handleFilterChange('location', e.target.value)}>
                {locations.map(loc => <option key={loc}>{loc}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label>Job Type</label>
              <select value={filters.jobType || 'All'} onChange={(e) => handleFilterChange('jobType', e.target.value)}>
                {jobTypes.map(type => <option key={type}>{type}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label>Min Salary (k)</label>
              <input
                type="number"
                placeholder="Minimum salary"
                value={filters.salary}
                onChange={(e) => handleFilterChange('salary', e.target.value)}
              />
            </div>
            <div className="filter-group">
              <label>Experience</label>
              <select value={filters.experience || 'All'} onChange={(e) => handleFilterChange('experience', e.target.value)}>
                <option>All</option>
                <option>0-2 years</option>
                <option>3-5 years</option>
                <option>5+ years</option>
              </select>
            </div>
          </div>
        )}

        <div className="jobs-container">
          {jobs.length === 0 ? (
            <div className="no-jobs">No jobs found matching your criteria</div>
          ) : (
            jobs.map(job => (
              <div key={job.id} className="job-card-large">
                <div className="job-card-content">
                  <div className="job-main-info">
                    <h2>{job.title}</h2>
                    <div className="company-info">{job.company}</div>
                    <div className="job-meta">
                      <span className="meta-item">📍 {job.location}</span>
                      <span className="meta-item">💰 {job.salary}</span>
                      <span className="meta-item">⏰ {job.experience}</span>
                      <span className="meta-item">📅 Posted: {job.posted}</span>
                    </div>
                    <p className="job-description">{job.description}</p>
                    <div className="job-tags">
                      {job.requirements.slice(0, 3).map((req, i) => (
                        <span key={i} className="tag">{req}</span>
                      ))}
                    </div>
                  </div>
                  <div className="job-actions">
                    <button 
                      className={`btn-save ${isJobSaved(job.id) ? 'saved' : ''}`}
                      onClick={(e) => handleSaveJob(job.id, e)}
                    >
                      {isJobSaved(job.id) ? '★ Saved' : '☆ Save'}
                    </button>
                    <Link to={`/jobs/${job.id}`} className="btn-primary">View Details</Link>
                    <Link to={`/jobs/${job.id}/apply`} className="btn-secondary">Apply Now</Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default JobListings;