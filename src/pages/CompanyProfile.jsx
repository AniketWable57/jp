import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/DashboardLayout';

const CompanyProfile = () => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('basic');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  
  // Company Profile State
  const [companyProfile, setCompanyProfile] = useState({
    companyName: '',
    email: '',
    phone: '',
    website: '',
    founded: '',
    companySize: '',
    industry: '',
    headquarters: '',
    locations: [],
    description: '',
    mission: '',
    vision: '',
    values: [],
    socialLinks: {
      linkedin: '',
      twitter: '',
      facebook: '',
      instagram: '',
      github: ''
    },
    logo: null,
    coverImage: null,
    videoUrl: '',
    benefits: [],
    culture: '',
    whyJoinUs: '',
    awards: []
  });

  // Team Members State
  const [teamMembers, setTeamMembers] = useState([
    {
      id: 1,
      name: 'John Doe',
      position: 'CEO & Founder',
      email: 'john@company.com',
      linkedin: 'https://linkedin.com/in/johndoe',
      avatar: 'https://i.pravatar.cc/150?img=7',
      bio: 'Visionary leader with 20+ years of experience'
    },
    {
      id: 2,
      name: 'Jane Smith',
      position: 'HR Director',
      email: 'jane@company.com',
      linkedin: 'https://linkedin.com/in/janesmith',
      avatar: 'https://i.pravatar.cc/150?img=8',
      bio: 'Passionate about building great teams'
    }
  ]);

  const [newTeamMember, setNewTeamMember] = useState({
    name: '',
    position: '',
    email: '',
    linkedin: '',
    bio: ''
  });

  const [showAddMember, setShowAddMember] = useState(false);

  // Jobs Posted
  const [jobsPosted, setJobsPosted] = useState([
    {
      id: 1,
      title: 'Senior React Developer',
      type: 'Full-time',
      location: 'New York, NY',
      posted: '2024-01-15',
      status: 'active',
      applicants: 45
    },
    {
      id: 2,
      title: 'Frontend Developer',
      type: 'Full-time',
      location: 'San Francisco, CA',
      posted: '2024-01-10',
      status: 'active',
      applicants: 32
    },
    {
      id: 3,
      title: 'Backend Engineer',
      type: 'Remote',
      location: 'Remote',
      posted: '2024-01-05',
      status: 'closed',
      applicants: 67
    }
  ]);

  useEffect(() => {
    // Load company profile data
    const savedProfile = localStorage.getItem('companyProfile');
    if (savedProfile) {
      setCompanyProfile(JSON.parse(savedProfile));
    } else {
      // Mock data
      setCompanyProfile({
        companyName: user?.name || 'Tech Corp',
        email: user?.email || 'contact@techcorp.com',
        phone: '+1 (555) 123-4567',
        website: 'https://techcorp.com',
        founded: '2015',
        companySize: '50-100',
        industry: 'Software Development',
        headquarters: 'New York, NY',
        locations: ['New York, NY', 'San Francisco, CA', 'Austin, TX'],
        description: 'Tech Corp is a leading technology company specializing in innovative software solutions. We help businesses transform their digital presence and achieve their goals through cutting-edge technology.',
        mission: 'To empower businesses with innovative technology solutions that drive growth and success.',
        vision: 'To become the world\'s most trusted technology partner, creating solutions that make a difference.',
        values: ['Innovation', 'Integrity', 'Collaboration', 'Excellence', 'Customer Focus'],
        socialLinks: {
          linkedin: 'https://linkedin.com/company/techcorp',
          twitter: 'https://twitter.com/techcorp',
          facebook: 'https://facebook.com/techcorp',
          instagram: 'https://instagram.com/techcorp',
          github: 'https://github.com/techcorp'
        },
        benefits: [
          'Competitive Salary',
          'Health Insurance',
          '401(k) Matching',
          'Remote Work Options',
          'Professional Development',
          'Gym Membership',
          'Flexible Hours',
          'Paid Time Off'
        ],
        culture: 'We foster a culture of innovation, collaboration, and continuous learning. Our team is passionate about technology and committed to making a positive impact.',
        whyJoinUs: 'Join us to work on exciting projects, learn from industry experts, and grow your career in a supportive environment.',
        awards: [
          { name: 'Best Place to Work 2023', year: 2023, issuer: 'Forbes' },
          { name: 'Top Tech Company', year: 2022, issuer: 'TechCrunch' }
        ]
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCompanyProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSocialLinkChange = (platform, value) => {
    setCompanyProfile(prev => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [platform]: value
      }
    }));
  };

  const handleArrayAdd = (field, value) => {
    if (value.trim()) {
      setCompanyProfile(prev => ({
        ...prev,
        [field]: [...prev[field], value]
      }));
    }
  };

  const handleArrayRemove = (field, index) => {
    setCompanyProfile(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCompanyProfile(prev => ({
          ...prev,
          logo: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCompanyProfile(prev => ({
          ...prev,
          coverImage: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      localStorage.setItem('companyProfile', JSON.stringify(companyProfile));
      updateProfile({ name: companyProfile.companyName });
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTeamMember = () => {
    if (newTeamMember.name && newTeamMember.position) {
      setTeamMembers([...teamMembers, { ...newTeamMember, id: Date.now(), avatar: `https://i.pravatar.cc/150?img=${teamMembers.length + 9}` }]);
      setNewTeamMember({ name: '', position: '', email: '', linkedin: '', bio: '' });
      setShowAddMember(false);
    }
  };

  const handleRemoveTeamMember = (id) => {
    setTeamMembers(teamMembers.filter(member => member.id !== id));
  };

  const getJobStatusBadge = (status) => {
    return status === 'active' ? 'status-active' : 'status-closed';
  };

  return (
    <DashboardLayout>
      <div className="company-profile">
        {/* Cover Image Section */}
        <div className="cover-section">
          {companyProfile.coverImage ? (
            <img src={companyProfile.coverImage} alt="Cover" className="cover-image" />
          ) : (
            <div className="cover-placeholder">
              <span>🏢</span>
              <p>Company Cover Image</p>
            </div>
          )}
          <button className="change-cover-btn" onClick={() => document.getElementById('coverInput').click()}>
            📷 Change Cover
          </button>
          <input
            type="file"
            id="coverInput"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleCoverImageUpload}
          />
          
          {/* Logo Section */}
          <div className="logo-section">
            {companyProfile.logo ? (
              <img src={companyProfile.logo} alt="Logo" className="company-logo" />
            ) : (
              <div className="logo-placeholder">
                <span>🏢</span>
              </div>
            )}
            <button className="change-logo-btn" onClick={() => document.getElementById('logoInput').click()}>
              Change Logo
            </button>
            <input
              type="file"
              id="logoInput"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleLogoUpload}
            />
          </div>
        </div>

        {/* Success/Error Messages */}
        {showSuccess && (
          <div className="alert alert-success">
            Profile updated successfully!
          </div>
        )}
        {showError && (
          <div className="alert alert-error">
            Error updating profile. Please try again.
          </div>
        )}

        {/* Tabs */}
        <div className="profile-tabs">
          <button className={`tab ${activeTab === 'basic' ? 'active' : ''}`} onClick={() => setActiveTab('basic')}>
            Basic Info
          </button>
          <button className={`tab ${activeTab === 'about' ? 'active' : ''}`} onClick={() => setActiveTab('about')}>
            About & Culture
          </button>
          <button className={`tab ${activeTab === 'team' ? 'active' : ''}`} onClick={() => setActiveTab('team')}>
            Team Members
          </button>
          <button className={`tab ${activeTab === 'jobs' ? 'active' : ''}`} onClick={() => setActiveTab('jobs')}>
            Jobs Posted
          </button>
          <button className={`tab ${activeTab === 'branding' ? 'active' : ''}`} onClick={() => setActiveTab('branding')}>
            Branding
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* Basic Info Tab */}
          {activeTab === 'basic' && (
            <div className="basic-info-section">
              <h2>Basic Information</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>Company Name *</label>
                  <input
                    type="text"
                    name="companyName"
                    value={companyProfile.companyName}
                    onChange={handleInputChange}
                    placeholder="Enter company name"
                  />
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={companyProfile.email}
                    onChange={handleInputChange}
                    placeholder="company@example.com"
                  />
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={companyProfile.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div className="form-group">
                  <label>Website</label>
                  <input
                    type="url"
                    name="website"
                    value={companyProfile.website}
                    onChange={handleInputChange}
                    placeholder="https://company.com"
                  />
                </div>

                <div className="form-group">
                  <label>Founded Year</label>
                  <input
                    type="text"
                    name="founded"
                    value={companyProfile.founded}
                    onChange={handleInputChange}
                    placeholder="2015"
                  />
                </div>

                <div className="form-group">
                  <label>Company Size</label>
                  <select name="companySize" value={companyProfile.companySize} onChange={handleInputChange}>
                    <option value="">Select size</option>
                    <option value="1-10">1-10 employees</option>
                    <option value="11-50">11-50 employees</option>
                    <option value="51-200">51-200 employees</option>
                    <option value="201-500">201-500 employees</option>
                    <option value="501-1000">501-1000 employees</option>
                    <option value="1000+">1000+ employees</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Industry</label>
                  <select name="industry" value={companyProfile.industry} onChange={handleInputChange}>
                    <option value="">Select industry</option>
                    <option value="Software Development">Software Development</option>
                    <option value="Information Technology">Information Technology</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="Fintech">Fintech</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Consulting">Consulting</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Headquarters</label>
                  <input
                    type="text"
                    name="headquarters"
                    value={companyProfile.headquarters}
                    onChange={handleInputChange}
                    placeholder="City, Country"
                  />
                </div>

                <div className="form-group full-width">
                  <label>Other Locations</label>
                  <div className="locations-list">
                    {companyProfile.locations.map((location, index) => (
                      <div key={index} className="location-tag">
                        {location}
                        <button onClick={() => handleArrayRemove('locations', index)}>×</button>
                      </div>
                    ))}
                  </div>
                  <div className="add-location">
                    <input
                      type="text"
                      id="newLocation"
                      placeholder="Add location"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleArrayAdd('locations', e.target.value);
                          e.target.value = '';
                        }
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Social Media Links</label>
                <div className="social-links">
                  <input
                    type="url"
                    placeholder="LinkedIn URL"
                    value={companyProfile.socialLinks.linkedin}
                    onChange={(e) => handleSocialLinkChange('linkedin', e.target.value)}
                  />
                  <input
                    type="url"
                    placeholder="Twitter URL"
                    value={companyProfile.socialLinks.twitter}
                    onChange={(e) => handleSocialLinkChange('twitter', e.target.value)}
                  />
                  <input
                    type="url"
                    placeholder="Facebook URL"
                    value={companyProfile.socialLinks.facebook}
                    onChange={(e) => handleSocialLinkChange('facebook', e.target.value)}
                  />
                  <input
                    type="url"
                    placeholder="Instagram URL"
                    value={companyProfile.socialLinks.instagram}
                    onChange={(e) => handleSocialLinkChange('instagram', e.target.value)}
                  />
                  <input
                    type="url"
                    placeholder="GitHub URL"
                    value={companyProfile.socialLinks.github}
                    onChange={(e) => handleSocialLinkChange('github', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button className="btn-save" onClick={handleSaveProfile} disabled={loading}>
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          )}

          {/* About & Culture Tab */}
          {activeTab === 'about' && (
            <div className="about-section">
              <h2>Company Description</h2>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={companyProfile.description}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Tell us about your company..."
                />
              </div>

              <h2>Mission & Vision</h2>
              <div className="form-group">
                <label>Mission Statement</label>
                <textarea
                  name="mission"
                  value={companyProfile.mission}
                  onChange={handleInputChange}
                  rows="2"
                  placeholder="Our mission..."
                />
              </div>

              <div className="form-group">
                <label>Vision Statement</label>
                <textarea
                  name="vision"
                  value={companyProfile.vision}
                  onChange={handleInputChange}
                  rows="2"
                  placeholder="Our vision..."
                />
              </div>

              <h2>Company Values</h2>
              <div className="values-list">
                {companyProfile.values.map((value, index) => (
                  <div key={index} className="value-tag">
                    {value}
                    <button onClick={() => handleArrayRemove('values', index)}>×</button>
                  </div>
                ))}
              </div>
              <div className="add-value">
                <input
                  type="text"
                  id="newValue"
                  placeholder="Add company value"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleArrayAdd('values', e.target.value);
                      e.target.value = '';
                    }
                  }}
                />
              </div>

              <h2>Benefits</h2>
              <div className="benefits-grid">
                {companyProfile.benefits.map((benefit, index) => (
                  <div key={index} className="benefit-item">
                    <span>✓ {benefit}</span>
                    <button onClick={() => handleArrayRemove('benefits', index)}>×</button>
                  </div>
                ))}
              </div>
              <div className="add-benefit">
                <input
                  type="text"
                  id="newBenefit"
                  placeholder="Add benefit"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleArrayAdd('benefits', e.target.value);
                      e.target.value = '';
                    }
                  }}
                />
              </div>

              <h2>Culture & Why Join Us</h2>
              <div className="form-group">
                <label>Company Culture</label>
                <textarea
                  name="culture"
                  value={companyProfile.culture}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Describe your company culture..."
                />
              </div>

              <div className="form-group">
                <label>Why Join Us</label>
                <textarea
                  name="whyJoinUs"
                  value={companyProfile.whyJoinUs}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Why should candidates join your company?"
                />
              </div>

              <div className="form-actions">
                <button className="btn-save" onClick={handleSaveProfile} disabled={loading}>
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          )}

          {/* Team Members Tab */}
          {activeTab === 'team' && (
            <div className="team-section">
              <div className="team-header">
                <h2>Team Members</h2>
                <button className="btn-add" onClick={() => setShowAddMember(true)}>
                  + Add Team Member
                </button>
              </div>

              <div className="team-grid">
                {teamMembers.map(member => (
                  <div key={member.id} className="team-card">
                    <img src={member.avatar} alt={member.name} className="team-avatar" />
                    <h3>{member.name}</h3>
                    <p className="team-position">{member.position}</p>
                    <p className="team-bio">{member.bio}</p>
                    <div className="team-actions">
                      {member.email && <a href={`mailto:${member.email}`} className="team-link">✉️</a>}
                      {member.linkedin && <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="team-link">🔗</a>}
                      <button onClick={() => handleRemoveTeamMember(member.id)} className="team-remove">🗑️</button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Member Modal */}
              {showAddMember && (
                <div className="modal-overlay" onClick={() => setShowAddMember(false)}>
                  <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <h3>Add Team Member</h3>
                    <div className="form-group">
                      <label>Name *</label>
                      <input
                        type="text"
                        value={newTeamMember.name}
                        onChange={(e) => setNewTeamMember({ ...newTeamMember, name: e.target.value })}
                        placeholder="Full name"
                      />
                    </div>
                    <div className="form-group">
                      <label>Position *</label>
                      <input
                        type="text"
                        value={newTeamMember.position}
                        onChange={(e) => setNewTeamMember({ ...newTeamMember, position: e.target.value })}
                        placeholder="Job title"
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={newTeamMember.email}
                        onChange={(e) => setNewTeamMember({ ...newTeamMember, email: e.target.value })}
                        placeholder="email@company.com"
                      />
                    </div>
                    <div className="form-group">
                      <label>LinkedIn URL</label>
                      <input
                        type="url"
                        value={newTeamMember.linkedin}
                        onChange={(e) => setNewTeamMember({ ...newTeamMember, linkedin: e.target.value })}
                        placeholder="https://linkedin.com/in/..."
                      />
                    </div>
                    <div className="form-group">
                      <label>Bio</label>
                      <textarea
                        value={newTeamMember.bio}
                        onChange={(e) => setNewTeamMember({ ...newTeamMember, bio: e.target.value })}
                        rows="3"
                        placeholder="Short bio..."
                      />
                    </div>
                    <div className="modal-actions">
                      <button onClick={() => setShowAddMember(false)}>Cancel</button>
                      <button className="btn-primary" onClick={handleAddTeamMember}>Add Member</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Jobs Posted Tab */}
          {activeTab === 'jobs' && (
            <div className="jobs-section">
              <div className="jobs-header">
                <h2>Jobs Posted</h2>
                <button className="btn-add" onClick={() => window.location.href = '/post-job'}>
                  + Post New Job
                </button>
              </div>

              <div className="jobs-table">
                <table>
                  <thead>
                    <tr>
                      <th>Job Title</th>
                      <th>Type</th>
                      <th>Location</th>
                      <th>Posted Date</th>
                      <th>Applicants</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobsPosted.map(job => (
                      <tr key={job.id}>
                        <td>{job.title}</td>
                        <td>{job.type}</td>
                        <td>{job.location}</td>
                        <td>{new Date(job.posted).toLocaleDateString()}</td>
                        <td>{job.applicants}</td>
                        <td>
                          <span className={`job-status ${getJobStatusBadge(job.status)}`}>
                            {job.status}
                          </span>
                        </td>
                        <td className="job-actions">
                          <button onClick={() => window.location.href = `/edit-job/${job.id}`}>Edit</button>
                          <button onClick={() => window.location.href = `/applicants/${job.id}`}>View Applicants</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Branding Tab */}
          {activeTab === 'branding' && (
            <div className="branding-section">
              <h2>Branding & Media</h2>
              
              <div className="form-group">
                <label>Company Video URL (YouTube/Vimeo)</label>
                <input
                  type="url"
                  name="videoUrl"
                  value={companyProfile.videoUrl}
                  onChange={handleInputChange}
                  placeholder="https://youtube.com/watch?v=..."
                />
              </div>

              <h2>Awards & Recognition</h2>
              <div className="awards-list">
                {companyProfile.awards.map((award, index) => (
                  <div key={index} className="award-item">
                    <strong>{award.name}</strong> - {award.year} by {award.issuer}
                    <button onClick={() => handleArrayRemove('awards', index)}>×</button>
                  </div>
                ))}
              </div>
              <div className="add-award">
                <input type="text" placeholder="Award name" id="awardName" />
                <input type="text" placeholder="Year" id="awardYear" />
                <input type="text" placeholder="Issuer" id="awardIssuer" />
                <button onClick={() => {
                  const name = document.getElementById('awardName').value;
                  const year = document.getElementById('awardYear').value;
                  const issuer = document.getElementById('awardIssuer').value;
                  if (name && year && issuer) {
                    handleArrayAdd('awards', { name, year, issuer });
                    document.getElementById('awardName').value = '';
                    document.getElementById('awardYear').value = '';
                    document.getElementById('awardIssuer').value = '';
                  }
                }}>Add Award</button>
              </div>

              <div className="form-actions">
                <button className="btn-save" onClick={handleSaveProfile} disabled={loading}>
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .company-profile {
          max-width: 1200px;
          margin: 0 auto;
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .cover-section {
          position: relative;
          height: 250px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .cover-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cover-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          color: white;
        }

        .cover-placeholder span {
          font-size: 48px;
          margin-bottom: 10px;
        }

        .change-cover-btn {
          position: absolute;
          bottom: 20px;
          right: 20px;
          background: rgba(0,0,0,0.7);
          color: white;
          border: none;
          padding: 8px 15px;
          border-radius: 5px;
          cursor: pointer;
        }

        .logo-section {
          position: absolute;
          bottom: -50px;
          left: 30px;
        }

        .company-logo {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 4px solid white;
          object-fit: cover;
          background: white;
        }

        .logo-placeholder {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 4px solid white;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 48px;
        }

        .change-logo-btn {
          position: absolute;
          bottom: 0;
          right: 0;
          background: rgba(0,0,0,0.7);
          color: white;
          border: none;
          padding: 4px 8px;
          border-radius: 5px;
          font-size: 12px;
          cursor: pointer;
        }

        .alert {
          padding: 15px;
          margin: 20px;
          border-radius: 5px;
          animation: slideDown 0.3s ease;
        }

        .alert-success {
          background: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }

        .alert-error {
          background: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .profile-tabs {
          display: flex;
          gap: 10px;
          padding: 20px 20px 0;
          border-bottom: 2px solid #f0f0f0;
          margin-top: 60px;
        }

        .tab {
          padding: 10px 20px;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 14px;
          color: #666;
          transition: all 0.3s;
        }

        .tab.active {
          color: #2196F3;
          border-bottom: 2px solid #2196F3;
          margin-bottom: -2px;
        }

        .tab-content {
          padding: 30px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          margin-bottom: 20px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group.full-width {
          grid-column: 1 / -1;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          color: #333;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 14px;
        }

        .form-group textarea {
          resize: vertical;
        }

        .locations-list,
        .values-list,
        .benefits-grid,
        .awards-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 10px;
        }

        .location-tag,
        .value-tag,
        .benefit-item,
        .award-item {
          background: #e3f2fd;
          padding: 5px 10px;
          border-radius: 5px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .location-tag button,
        .value-tag button,
        .benefit-item button,
        .award-item button {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 16px;
          color: #f44336;
        }

        .add-location,
        .add-value,
        .add-benefit,
        .add-award {
          display: flex;
          gap: 10px;
          margin-top: 10px;
        }

        .add-location input,
        .add-value input,
        .add-benefit input {
          flex: 1;
          padding: 8px;
          border: 1px solid #ddd;
          border-radius: 5px;
        }

        .social-links {
          display: grid;
          gap: 10px;
        }

        .form-actions {
          margin-top: 30px;
          text-align: right;
        }

        .btn-save {
          padding: 12px 30px;
          background: #2196F3;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 14px;
        }

        .btn-save:hover {
          background: #1976d2;
        }

        .team-header,
        .jobs-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .btn-add {
          padding: 10px 20px;
          background: #4CAF50;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 20px;
        }

        .team-card {
          background: #f9f9f9;
          padding: 20px;
          border-radius: 10px;
          text-align: center;
        }

        .team-avatar {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          margin-bottom: 15px;
        }

        .team-card h3 {
          margin: 0 0 5px 0;
        }

        .team-position {
          color: #666;
          font-size: 14px;
          margin-bottom: 10px;
        }

        .team-bio {
          font-size: 13px;
          color: #888;
          margin-bottom: 15px;
        }

        .team-actions {
          display: flex;
          justify-content: center;
          gap: 10px;
        }

        .team-link {
          text-decoration: none;
          font-size: 18px;
        }

        .team-remove {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 18px;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal-content {
          background: white;
          padding: 30px;
          border-radius: 10px;
          width: 90%;
          max-width: 500px;
          max-height: 80vh;
          overflow-y: auto;
        }

        .modal-actions {
          display: flex;
          gap: 10px;
          justify-content: flex-end;
          margin-top: 20px;
        }

        .jobs-table {
          overflow-x: auto;
        }

        .jobs-table table {
          width: 100%;
          border-collapse: collapse;
        }

        .jobs-table th,
        .jobs-table td {
          padding: 12px;
          text-align: left;
          border-bottom: 1px solid #f0f0f0;
        }

        .jobs-table th {
          background: #f5f5f5;
          font-weight: 500;
        }

        .job-status {
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
        }

        .status-active {
          background: #e8f5e9;
          color: #4caf50;
        }

        .status-closed {
          background: #ffebee;
          color: #f44336;
        }

        .job-actions {
          display: flex;
          gap: 10px;
        }

        .job-actions button {
          padding: 5px 10px;
          background: #2196F3;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
        }

        h2 {
          margin: 20px 0 15px 0;
          color: #333;
          font-size: 20px;
        }

        @media (max-width: 768px) {
          .profile-tabs {
            overflow-x: auto;
          }
          
          .form-grid {
            grid-template-columns: 1fr;
          }
          
          .team-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </DashboardLayout>
  );
};

export default CompanyProfile;