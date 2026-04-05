import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
    dateOfBirth: user?.dateOfBirth || '',
    gender: user?.gender || '',
    skills: user?.skills || '',
    experience: user?.experience || '',
    education: user?.education || '',
    currentJob: user?.currentJob || '',
    expectedSalary: user?.expectedSalary || '',
    languages: user?.languages || '',
    portfolio: user?.portfolio || '',
    linkedin: user?.linkedin || '',
    github: user?.github || '',
    bio: user?.bio || ''
  });

  const [resume, setResume] = useState(null);
  const [profilePicture, setProfilePicture] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (type === 'resume') {
      setResume(file);
    } else if (type === 'profilePicture') {
      setProfilePicture(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    
      <div className="profile-page-full">
        <div className="profile-header-full">
          <div className="profile-cover"></div>
          <div className="profile-avatar-section">
            <div className="profile-avatar-large">
              {profilePicture ? (
                <img src={profilePicture} alt="Profile" />
              ) : (
                <div className="avatar-initials">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
              )}
              {isEditing && (
                <label className="avatar-upload">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'profilePicture')}
                    style={{ display: 'none' }}
                  />
                  <span className="upload-icon">📷</span>
                </label>
              )}
            </div>
            <div className="profile-info-header">
              <h1>{user?.name}</h1>
              <p className="profile-email">{user?.email}</p>
              <p className="profile-role">
                {user?.role === 'jobseeker' ? 'Job Seeker' : user?.role === 'company' ? 'Company Representative' : 'Admin'}
              </p>
            </div>
            {!isEditing && (
              <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>
                ✏️ Edit Profile
              </button>
            )}
          </div>
        </div>

        <div className="profile-content-full">
          <div className="profile-tabs">
            <button 
              className={`tab-btn ${activeTab === 'personal' ? 'active' : ''}`}
              onClick={() => setActiveTab('personal')}
            >
              Personal Info
            </button>
            <button 
              className={`tab-btn ${activeTab === 'professional' ? 'active' : ''}`}
              onClick={() => setActiveTab('professional')}
            >
              Professional Info
            </button>
            <button 
              className={`tab-btn ${activeTab === 'documents' ? 'active' : ''}`}
              onClick={() => setActiveTab('documents')}
            >
              Documents
            </button>
            <button 
              className={`tab-btn ${activeTab === 'social' ? 'active' : ''}`}
              onClick={() => setActiveTab('social')}
            >
              Social Links
            </button>
          </div>

          <div className="profile-tab-content">
            {activeTab === 'personal' && (
              <form onSubmit={handleSubmit} className="profile-form-full">
                <div className="form-section">
                  <h3>Basic Information</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        disabled={!isEditing}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={!isEditing}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={!isEditing}
                        placeholder="+1 234 567 8900"
                      />
                    </div>
                    <div className="form-group">
                      <label>Location</label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        disabled={!isEditing}
                        placeholder="City, Country"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Date of Birth</label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="form-group">
                      <label>Gender</label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        disabled={!isEditing}
                      >
                        <option value="">Select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Bio / About Me</label>
                    <textarea
                      name="bio"
                      rows="4"
                      value={formData.bio}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="Tell us about yourself..."
                    ></textarea>
                  </div>
                </div>

                {isEditing && (
                  <div className="form-actions">
                    <button type="button" className="btn-secondary" onClick={() => setIsEditing(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      Save Changes
                    </button>
                  </div>
                )}
              </form>
            )}

            {activeTab === 'professional' && (
              <form onSubmit={handleSubmit} className="profile-form-full">
                <div className="form-section">
                  <h3>Professional Information</h3>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Current Job Title</label>
                      <input
                        type="text"
                        name="currentJob"
                        value={formData.currentJob}
                        onChange={handleChange}
                        disabled={!isEditing}
                        placeholder="e.g., Software Engineer"
                      />
                    </div>
                    <div className="form-group">
                      <label>Expected Salary (USD)</label>
                      <input
                        type="text"
                        name="expectedSalary"
                        value={formData.expectedSalary}
                        onChange={handleChange}
                        disabled={!isEditing}
                        placeholder="e.g., 80,000 - 100,000"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Skills (comma separated)</label>
                    <textarea
                      name="skills"
                      rows="3"
                      value={formData.skills}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="React, JavaScript, Python, Node.js, MongoDB"
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label>Work Experience</label>
                    <textarea
                      name="experience"
                      rows="4"
                      value={formData.experience}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="Company Name - Position - Duration - Description"
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label>Education</label>
                    <textarea
                      name="education"
                      rows="3"
                      value={formData.education}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="Degree - Institution - Year - GPA"
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label>Languages Known</label>
                    <input
                      type="text"
                      name="languages"
                      value={formData.languages}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="English, Spanish, French"
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="form-actions">
                    <button type="button" className="btn-secondary" onClick={() => setIsEditing(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      Save Changes
                    </button>
                  </div>
                )}
              </form>
            )}

            {activeTab === 'documents' && (
              <div className="profile-form-full">
                <div className="form-section">
                  <h3>Resume/CV</h3>
                  <div className="document-upload">
                    {resume ? (
                      <div className="document-info">
                        <span>📄 {resume.name}</span>
                        <button onClick={() => setResume(null)}>Remove</button>
                      </div>
                    ) : (
                      <div className="upload-area">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => handleFileChange(e, 'resume')}
                          disabled={!isEditing}
                          id="resume-upload"
                        />
                        <label htmlFor="resume-upload" className="upload-label">
                          📄 Upload Resume (PDF, DOC, DOCX)
                        </label>
                      </div>
                    )}
                    <p className="file-hint">Maximum file size: 5MB</p>
                  </div>
                </div>

                <div className="form-section">
                  <h3>Additional Documents</h3>
                  <div className="document-list">
                    <div className="document-item">
                      <span>📑 Cover Letter</span>
                      <button className="upload-doc-btn">Upload</button>
                    </div>
                    <div className="document-item">
                      <span>🎓 Certificates</span>
                      <button className="upload-doc-btn">Upload</button>
                    </div>
                    <div className="document-item">
                      <span>🏆 Portfolio</span>
                      <button className="upload-doc-btn">Upload</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'social' && (
              <form onSubmit={handleSubmit} className="profile-form-full">
                <div className="form-section">
                  <h3>Social Media Links</h3>
                  
                  <div className="form-group">
                    <label>Portfolio Website</label>
                    <input
                      type="url"
                      name="portfolio"
                      value={formData.portfolio}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="https://yourportfolio.com"
                    />
                  </div>

                  <div className="form-group">
                    <label>LinkedIn Profile</label>
                    <input
                      type="url"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="https://linkedin.com/in/username"
                    />
                  </div>

                  <div className="form-group">
                    <label>GitHub Profile</label>
                    <input
                      type="url"
                      name="github"
                      value={formData.github}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="https://github.com/username"
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="form-actions">
                    <button type="button" className="btn-secondary" onClick={() => setIsEditing(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      Save Changes
                    </button>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
   
  );
};

export default Profile;