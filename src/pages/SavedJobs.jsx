import React from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import { useJobs } from '../context/JobContext';

const SavedJobs = () => {
  const { jobs, savedJobs, unsaveJob } = useJobs();
  const savedJobsList = jobs.filter(job => savedJobs.includes(job.id));

  return (
    <DashboardLayout>
      <div className="saved-jobs-page">
        <h1>Saved Jobs</h1>
        
        {savedJobsList.length === 0 ? (
          <div className="no-saved-jobs">
            <p>You haven't saved any jobs yet.</p>
            <Link to="/jobs" className="btn-primary">Browse Jobs</Link>
          </div>
        ) : (
          <div className="saved-jobs-list">
            {savedJobsList.map(job => (
              <div key={job.id} className="job-card">
                <div className="job-header">
                  <h3>{job.title}</h3>
                  <span className="job-type">{job.type}</span>
                </div>
                <div className="job-company">{job.company}</div>
                <div className="job-details">
                  <span>📍 {job.location}</span>
                  <span>💰 {job.salary}</span>
                </div>
                <div className="job-actions">
                  <Link to={`/jobs/${job.id}`} className="btn-secondary">View Details</Link>
                  <button className="btn-save saved" onClick={() => unsaveJob(job.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default SavedJobs;