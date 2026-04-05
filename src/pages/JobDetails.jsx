import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/DashboardLayout';
import './Styles/JobDetails.css'; // Import custom CSS for styling

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getJobById, applyForJob, saveJob, unsaveJob, isJobSaved } = useJobs();
  const { isJobSeeker, user } = useAuth();
  const [job, setJob] = useState(null);
  const [isApplying, setIsApplying] = useState(false);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [applicationData, setApplicationData] = useState({
    name: '',
    email: '',
    phone: '',
    coverLetter: '',
    resume: null,
    portfolio: '',
    linkedin: '',
    github: '',
    expectedSalary: '',
    noticePeriod: '',
    currentCompany: '',
    highestQualification: '',
    yearsOfExperience: ''
  });

  useEffect(() => {
    const jobData = getJobById(id);
    setJob(jobData);
    // Pre-fill application data from user context
    if (user) {
      setApplicationData(prev => ({
        ...prev,
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        yearsOfExperience: user.yearsOfExperience || '',
        highestQualification: user.highestQualification || '',
        currentCompany: user.currentCompany || ''
      }));
    }
  }, [id, getJobById, user]);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'resume' && files) {
      setApplicationData(prev => ({ ...prev, resume: files[0] }));
    } else {
      setApplicationData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleApply = async () => {
    setIsApplying(true);
    try {
      const submissionData = {
        ...applicationData,
        jobTitle: job.title,
        jobId: job.id,
        company: job.company,
        appliedDate: new Date().toISOString(),
        coverLetter: applicationData.coverLetter || 
          `I am excited to apply for the ${job.title} position at ${job.company}. 
          With my background in ${applicationData.highestQualification} and 
          ${applicationData.yearsOfExperience} years of experience, I am confident 
          I can contribute significantly to your team.`
      };
      
      await applyForJob(job.id, submissionData);
      setShowApplicationModal(false);
      alert('Application submitted successfully! Our team will review your application.');
      navigate('/my-applications');
    } catch (error) {
      alert('Failed to submit application. Please try again.');
      console.error(error);
    } finally {
      setIsApplying(false);
    }
  };

  const handleSaveJob = () => {
    if (isJobSaved(job.id)) {
      unsaveJob(job.id);
      alert('Job removed from saved jobs');
    } else {
      saveJob(job.id);
      alert('Job saved successfully!');
    }
  };

  if (!job) {
    return (
      <DashboardLayout>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading job details...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="job-details-page">
        {/* Header Section */}
        <div className="job-details-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate(-1)}>
              ← Back
            </button>
            <h1>{job.title}</h1>
            <div className="company-info">
              <span className="company-name">{job.company}</span>
              <span className="rating">⭐ {job.rating || '4.5'} · {job.reviews || '100+'} reviews</span>
            </div>
          </div>
          <div className="job-actions">
            {isJobSeeker && (
              <>
                <button 
                  className={`btn-save ${isJobSaved(job.id) ? 'saved' : ''}`} 
                  onClick={handleSaveJob}
                >
                  {isJobSaved(job.id) ? '★ Saved' : '☆ Save'}
                </button>
                <button 
                  className="btn-primary" 
                  onClick={() => setShowApplicationModal(true)}
                >
                  📝 Apply Now
                </button>
              </>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="quick-stats">
          <div className="stat">
            <span className="stat-icon">💰</span>
            <div>
              <strong>{job.salary}</strong>
              <small>Annual Salary</small>
            </div>
          </div>
          <div className="stat">
            <span className="stat-icon">📍</span>
            <div>
              <strong>{job.location}</strong>
              <small>Location</small>
            </div>
          </div>
          <div className="stat">
            <span className="stat-icon">💼</span>
            <div>
              <strong>{job.type}</strong>
              <small>Job Type</small>
            </div>
          </div>
          <div className="stat">
            <span className="stat-icon">📅</span>
            <div>
              <strong>{job.experience}</strong>
              <small>Experience</small>
            </div>
          </div>
          <div className="stat">
            <span className="stat-icon">🎓</span>
            <div>
              <strong>{job.education || "Bachelor's Degree"}</strong>
              <small>Education</small>
            </div>
          </div>
          <div className="stat">
            <span className="stat-icon">👥</span>
            <div>
              <strong>{job.vacancies || 1}</strong>
              <small>Vacancies</small>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="job-content-grid">
          {/* Left Column */}
          <div className="job-main-info">
            <div className="job-section">
              <h2>📋 Job Description</h2>
              <p>{job.description}</p>
            </div>

            <div className="job-section">
              <h2>✓ Requirements</h2>
              <ul className="requirements-list">
                {job.requirements.map((req, index) => (
                  <li key={index}>
                    <span className="checkmark">✓</span> {req}
                  </li>
                ))}
              </ul>
            </div>

            <div className="job-section">
              <h2>🎁 Benefits & Perks</h2>
              <div className="benefits-grid">
                {job.benefits.map((benefit, index) => (
                  <div key={index} className="benefit-card">
                    <span className="benefit-icon">🎯</span>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="job-section">
              <h2>📊 Key Responsibilities</h2>
              <ul className="responsibilities-list">
                {job.responsibilities?.map((resp, index) => (
                  <li key={index}>{resp}</li>
                )) || (
                  <>
                    <li>Develop and maintain high-quality web applications</li>
                    <li>Collaborate with cross-functional teams</li>
                    <li>Write clean, scalable, and efficient code</li>
                    <li>Participate in code reviews and technical discussions</li>
                  </>
                )}
              </ul>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="job-sidebar">
            <div className="sidebar-card">
              <h3>🏢 About {job.company}</h3>
              <p>{job.companyDescription || "Leading company in the industry with innovative solutions and great work culture."}</p>
              <div className="company-stats">
                <div>👥 Size: {job.companySize || "100-500 employees"}</div>
                <div>🏭 Industry: {job.industry || "Technology"}</div>
                <div>📅 Founded: {job.foundedYear || "2015"}</div>
              </div>
            </div>

            <div className="sidebar-card">
              <h3>⏰ Job Details</h3>
              <div className="detail-item">
                <strong>Posted:</strong> {job.posted}
              </div>
              <div className="detail-item">
                <strong>Application Deadline:</strong> {job.deadline || "30 days from posting"}
              </div>
              <div className="detail-item">
                <strong>Work Schedule:</strong> {job.schedule || "Monday - Friday"}
              </div>
              <div className="detail-item">
                <strong>Remote Policy:</strong> {job.remotePolicy || "Hybrid"}
              </div>
            </div>

            <div className="sidebar-card">
              <h3>📞 Contact Info</h3>
              <div className="detail-item">
                <strong>Hiring Manager:</strong> {job.hiringManager || "Talent Acquisition Team"}
              </div>
              <div className="detail-item">
                <strong>Email:</strong> {job.contactEmail || "careers@company.com"}
              </div>
            </div>

            <div className="sidebar-card">
              <h3>📊 Skills Required</h3>
              <div className="skills-tags">
                {job.skills?.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                )) || (
                  <>
                    <span className="skill-tag">React</span>
                    <span className="skill-tag">JavaScript</span>
                    <span className="skill-tag">HTML/CSS</span>
                    <span className="skill-tag">Node.js</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {showApplicationModal && (
        <div className="modal-overlay" onClick={() => setShowApplicationModal(false)}>
          <div className="application-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Apply for {job.title}</h2>
              <button className="close-btn" onClick={() => setShowApplicationModal(false)}>×</button>
            </div>
            
            <div className="modal-body">
              <form className="application-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input type="text" name="name" value={applicationData.name} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input type="email" name="email" value={applicationData.email} onChange={handleInputChange} required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input type="tel" name="phone" value={applicationData.phone} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label>Current Company</label>
                    <input type="text" name="currentCompany" value={applicationData.currentCompany} onChange={handleInputChange} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Years of Experience *</label>
                    <select name="yearsOfExperience" value={applicationData.yearsOfExperience} onChange={handleInputChange} required>
                      <option value="">Select</option>
                      <option value="0-1">0-1 years</option>
                      <option value="1-3">1-3 years</option>
                      <option value="3-5">3-5 years</option>
                      <option value="5-8">5-8 years</option>
                      <option value="8+">8+ years</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Highest Qualification *</label>
                    <select name="highestQualification" value={applicationData.highestQualification} onChange={handleInputChange} required>
                      <option value="">Select</option>
                      <option value="Bachelor's">Bachelor's Degree</option>
                      <option value="Master's">Master's Degree</option>
                      <option value="PhD">PhD</option>
                      <option value="Diploma">Diploma</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Expected Salary (Annual)</label>
                    <input type="text" name="expectedSalary" placeholder="e.g., $60,000" value={applicationData.expectedSalary} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label>Notice Period</label>
                    <select name="noticePeriod" value={applicationData.noticePeriod} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="Immediate">Immediate</option>
                      <option value="15 days">15 days</option>
                      <option value="30 days">30 days</option>
                      <option value="45 days">45 days</option>
                      <option value="60 days">60 days</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>LinkedIn Profile</label>
                    <input type="url" name="linkedin" placeholder="https://linkedin.com/in/username" value={applicationData.linkedin} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label>Portfolio/GitHub</label>
                    <input type="url" name="github" placeholder="https://github.com/username" value={applicationData.github} onChange={handleInputChange} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Cover Letter</label>
                  <textarea name="coverLetter" rows="4" value={applicationData.coverLetter} onChange={handleInputChange} 
                    placeholder="Tell us why you're the perfect fit for this role..."
                  ></textarea>
                </div>

                <div className="form-group">
                  <label>Upload Resume/CV *</label>
                  <input type="file" name="resume" accept=".pdf,.doc,.docx" onChange={handleInputChange} required />
                  <small>Accepted formats: PDF, DOC, DOCX (Max 5MB)</small>
                </div>
              </form>
            </div>

            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowApplicationModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleApply} disabled={isApplying}>
                {isApplying ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default JobDetails;