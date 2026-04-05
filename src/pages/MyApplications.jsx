import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { useJobs } from '../context/JobContext';

const MyApplications = () => {
  const { applications, getJobById } = useJobs();
  const [filter, setFilter] = useState('all');
  const [selectedApplication, setSelectedApplication] = useState(null);

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#ff9800';
      case 'review': return '#2196f3';
      case 'interview': return '#4caf50';
      case 'rejected': return '#f44336';
      default: return '#999';
    }
  };

  const handleApplicationClick = (application) => {
    const jobDetails = getJobById(application.jobId);
    setSelectedApplication({ ...application, jobDetails });
  };

  const closeModal = () => {
    setSelectedApplication(null);
  };

  return (
    <DashboardLayout>
      <div className="applications-page">
        <h1>My Applications</h1>
        
        <div className="filter-tabs">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
            All
          </button>
          <button className={filter === 'pending' ? 'active' : ''} onClick={() => setFilter('pending')}>
            Pending
          </button>
          <button className={filter === 'review' ? 'active' : ''} onClick={() => setFilter('review')}>
            Under Review
          </button>
          <button className={filter === 'interview' ? 'active' : ''} onClick={() => setFilter('interview')}>
            Interview
          </button>
          <button className={filter === 'rejected' ? 'active' : ''} onClick={() => setFilter('rejected')}>
            Rejected
          </button>
        </div>

        <div className="applications-list">
          {filteredApplications.length === 0 ? (
            <div className="no-applications">
              <p>You haven't applied for any jobs yet.</p>
            </div>
          ) : (
            filteredApplications.map(app => (
              <div 
                key={app.id} 
                className="application-card"
                onClick={() => handleApplicationClick(app)}
                style={{ cursor: 'pointer' }}
              >
                <div className="application-header">
                  <h3>{app.jobDetails?.title || `Job ID: ${app.jobId}`}</h3>
                  <span className="status-badge" style={{ backgroundColor: getStatusColor(app.status) }}>
                    {app.status.toUpperCase()}
                  </span>
                </div>
                <div className="application-details">
                  <p><strong>Company:</strong> {app.jobDetails?.company || 'Loading...'}</p>
                  <p><strong>Applied on:</strong> {new Date(app.appliedDate).toLocaleDateString()}</p>
                  <p><strong>Application ID:</strong> {app.id}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Application Details Modal */}
        {selectedApplication && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={closeModal}>&times;</button>
              
              <div className="application-detail-modal">
                <h2>Application Details</h2>
                
                {/* Job Information Section */}
                <div className="detail-section">
                  <h3>Job Information</h3>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <label>Job Title:</label>
                      <p>{selectedApplication.jobDetails?.title || 'N/A'}</p>
                    </div>
                    <div className="detail-item">
                      <label>Company:</label>
                      <p>{selectedApplication.jobDetails?.company || 'N/A'}</p>
                    </div>
                    <div className="detail-item">
                      <label>Location:</label>
                      <p>{selectedApplication.jobDetails?.location || 'N/A'}</p>
                    </div>
                    <div className="detail-item">
                      <label>Job Type:</label>
                      <p>{selectedApplication.jobDetails?.type || 'N/A'}</p>
                    </div>
                    <div className="detail-item">
                      <label>Salary:</label>
                      <p>{selectedApplication.jobDetails?.salary || 'N/A'}</p>
                    </div>
                    <div className="detail-item">
                      <label>Experience Required:</label>
                      <p>{selectedApplication.jobDetails?.experience || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                {/* Application Status Section */}
                <div className="detail-section">
                  <h3>Application Status</h3>
                  <div className="status-container">
                    <span 
                      className="status-badge-large" 
                      style={{ backgroundColor: getStatusColor(selectedApplication.status) }}
                    >
                      {selectedApplication.status.toUpperCase()}
                    </span>
                    <div className="detail-item">
                      <label>Applied Date:</label>
                      <p>{new Date(selectedApplication.appliedDate).toLocaleDateString()}</p>
                    </div>
                    <div className="detail-item">
                      <label>Application ID:</label>
                      <p>{selectedApplication.id}</p>
                    </div>
                  </div>
                </div>

                {/* Applicant Information Section */}
                <div className="detail-section">
                  <h3>Applicant Information</h3>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <label>Full Name:</label>
                      <p>{selectedApplication.name || 'N/A'}</p>
                    </div>
                    <div className="detail-item">
                      <label>Email:</label>
                      <p>{selectedApplication.email || 'N/A'}</p>
                    </div>
                    <div className="detail-item">
                      <label>Phone:</label>
                      <p>{selectedApplication.phone || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                {/* Cover Letter Section */}
                {selectedApplication.coverLetter && (
                  <div className="detail-section">
                    <h3>Cover Letter</h3>
                    <div className="cover-letter">
                      <p>{selectedApplication.coverLetter}</p>
                    </div>
                  </div>
                )}

                {/* Resume Section */}
                {selectedApplication.resume && (
                  <div className="detail-section">
                    <h3>Resume</h3>
                    <a href={selectedApplication.resume} className="resume-link" target="_blank" rel="noopener noreferrer">
                      View Resume
                    </a>
                  </div>
                )}

                {/* Job Description Section */}
                {selectedApplication.jobDetails?.description && (
                  <div className="detail-section">
                    <h3>Job Description</h3>
                    <div className="job-description">
                      <p>{selectedApplication.jobDetails.description}</p>
                    </div>
                  </div>
                )}

                {/* Requirements Section */}
                {selectedApplication.jobDetails?.requirements && (
                  <div className="detail-section">
                    <h3>Requirements</h3>
                    <ul className="requirements-list">
                      {selectedApplication.jobDetails.requirements.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .application-card {
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        
        .application-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0,0,0,0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        
        .modal-content {
          background: white;
          border-radius: 12px;
          max-width: 800px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          padding: 20px;
        }
        
        .modal-close {
          position: absolute;
          top: 15px;
          right: 15px;
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          color: #666;
        }
        
        .modal-close:hover {
          color: #000;
        }
        
        .detail-section {
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid #eee;
        }
        
        .detail-section h3 {
          margin-bottom: 12px;
          color: #333;
        }
        
        .detail-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        
        .detail-item {
          margin-bottom: 8px;
        }
        
        .detail-item label {
          font-weight: 600;
          color: #666;
          display: block;
          margin-bottom: 4px;
        }
        
        .detail-item p {
          margin: 0;
          color: #333;
        }
        
        .status-badge-large {
          display: inline-block;
          padding: 8px 16px;
          border-radius: 20px;
          color: white;
          font-weight: 600;
          margin-bottom: 12px;
        }
        
        .cover-letter {
          background-color: #f9f9f9;
          padding: 12px;
          border-radius: 8px;
          line-height: 1.6;
        }
        
        .resume-link {
          display: inline-block;
          padding: 8px 16px;
          background-color: #007bff;
          color: white;
          text-decoration: none;
          border-radius: 6px;
        }
        
        .resume-link:hover {
          background-color: #0056b3;
        }
        
        .job-description {
          line-height: 1.6;
          color: #555;
        }
        
        .requirements-list {
          margin: 0;
          padding-left: 20px;
        }
        
        .requirements-list li {
          margin-bottom: 8px;
          line-height: 1.5;
        }
      `}</style>
    </DashboardLayout>
  );
};

export default MyApplications;