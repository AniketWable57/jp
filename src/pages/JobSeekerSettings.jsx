import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/DashboardLayout';

const JobSeekerSettings = () => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  // Profile Settings
  const [profileSettings, setProfileSettings] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    location: '',
    address: '',
    about: '',
    profilePicture: null,
    profilePicturePreview: ''
  });

  // Professional Settings
  const [professionalSettings, setProfessionalSettings] = useState({
    currentTitle: '',
    currentCompany: '',
    yearsOfExperience: '',
    employmentType: '',
    industry: '',
    salaryExpectation: '',
    noticePeriod: '',
    willingToRelocate: false,
    remotePreference: 'hybrid',
    preferredLocations: []
  });

  // Job Preferences
  const [jobPreferences, setJobPreferences] = useState({
    jobTypes: [],
    industries: [],
    positions: [],
    locations: [],
    salaryMin: '',
    salaryMax: '',
    remoteOnly: false,
    excludeCompanies: []
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    jobAlerts: true,
    applicationUpdates: true,
    messageAlerts: true,
    savedJobAlerts: false,
    weeklyDigest: true,
    marketingEmails: false,
    profileViewAlerts: true
  });

  // Privacy Settings
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    showEmail: true,
    showPhone: false,
    showCurrentCompany: true,
    allowRecruitersToContact: true,
    hideFromSpecificCompanies: [],
    dataSharing: true
  });

  // Resume Settings
  const [resumeSettings, setResumeSettings] = useState({
    defaultResume: null,
    resumes: [],
    resumeVisibility: 'public',
    autoFillApplications: true
  });

  // Account Security
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    loginAlerts: true,
    sessionTimeout: '60',
    connectedDevices: []
  });

  // Password Change
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // New location input
  const [newLocation, setNewLocation] = useState('');
  const [newPreferredLocation, setNewPreferredLocation] = useState('');
  const [newExcludeCompany, setNewExcludeCompany] = useState('');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = () => {
    const savedSettings = localStorage.getItem('jobSeekerSettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setProfileSettings(settings.profile || profileSettings);
      setProfessionalSettings(settings.professional || professionalSettings);
      setJobPreferences(settings.preferences || jobPreferences);
      setNotificationSettings(settings.notifications || notificationSettings);
      setPrivacySettings(settings.privacy || privacySettings);
      setResumeSettings(settings.resume || resumeSettings);
      setSecuritySettings(settings.security || securitySettings);
    } else {
      // Set mock data
      setProfileSettings({
        ...profileSettings,
        firstName: user?.name?.split(' ')[0] || 'John',
        lastName: user?.name?.split(' ')[1] || 'Doe',
        email: user?.email || 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        location: 'New York, NY',
        about: 'Passionate software developer with 5+ years of experience in full-stack development.'
      });
      setProfessionalSettings({
        ...professionalSettings,
        currentTitle: 'Senior Software Engineer',
        currentCompany: 'Tech Corp',
        yearsOfExperience: '5-7 years',
        employmentType: 'full-time',
        industry: 'Software Development',
        salaryExpectation: '120k-140k',
        noticePeriod: '30 days',
        willingToRelocate: true,
        remotePreference: 'hybrid',
        preferredLocations: ['New York, NY', 'Remote']
      });
      setJobPreferences({
        ...jobPreferences,
        jobTypes: ['Full-time', 'Remote'],
        industries: ['Software Development', 'Technology'],
        positions: ['Senior Developer', 'Tech Lead'],
        locations: ['New York, NY', 'Remote'],
        salaryMin: '100000',
        salaryMax: '150000',
        remoteOnly: false,
        excludeCompanies: []
      });
    }
  };

  const saveSettings = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const allSettings = {
        profile: profileSettings,
        professional: professionalSettings,
        preferences: jobPreferences,
        notifications: notificationSettings,
        privacy: privacySettings,
        resume: resumeSettings,
        security: securitySettings
      };
      
      localStorage.setItem('jobSeekerSettings', JSON.stringify(allSettings));
      updateProfile({ 
        name: `${profileSettings.firstName} ${profileSettings.lastName}`,
        email: profileSettings.email 
      });
      
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleProfilePictureUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileSettings({
          ...profileSettings,
          profilePicture: file,
          profilePicturePreview: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePasswordChange = async () => {
    if (newPassword !== confirmPassword) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
      return;
    }
    if (newPassword.length < 8) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
      return;
    }
    
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowSuccess(true);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  const addJobType = (type) => {
    if (type && !jobPreferences.jobTypes.includes(type)) {
      setJobPreferences({
        ...jobPreferences,
        jobTypes: [...jobPreferences.jobTypes, type]
      });
    }
  };

  const removeJobType = (type) => {
    setJobPreferences({
      ...jobPreferences,
      jobTypes: jobPreferences.jobTypes.filter(t => t !== type)
    });
  };

  const addIndustry = (industry) => {
    if (industry && !jobPreferences.industries.includes(industry)) {
      setJobPreferences({
        ...jobPreferences,
        industries: [...jobPreferences.industries, industry]
      });
    }
  };

  const removeIndustry = (industry) => {
    setJobPreferences({
      ...jobPreferences,
      industries: jobPreferences.industries.filter(i => i !== industry)
    });
  };

  const addLocation = () => {
    if (newPreferredLocation && !jobPreferences.locations.includes(newPreferredLocation)) {
      setJobPreferences({
        ...jobPreferences,
        locations: [...jobPreferences.locations, newPreferredLocation]
      });
      setNewPreferredLocation('');
    }
  };

  const removeLocation = (location) => {
    setJobPreferences({
      ...jobPreferences,
      locations: jobPreferences.locations.filter(l => l !== location)
    });
  };

  const addExcludeCompany = () => {
    if (newExcludeCompany && !privacySettings.hideFromSpecificCompanies.includes(newExcludeCompany)) {
      setPrivacySettings({
        ...privacySettings,
        hideFromSpecificCompanies: [...privacySettings.hideFromSpecificCompanies, newExcludeCompany]
      });
      setNewExcludeCompany('');
    }
  };

  const removeExcludeCompany = (company) => {
    setPrivacySettings({
      ...privacySettings,
      hideFromSpecificCompanies: privacySettings.hideFromSpecificCompanies.filter(c => c !== company)
    });
  };

  return (
    <DashboardLayout>
      <div className="jobseeker-settings">
        <div className="settings-header">
          <h1>Account Settings</h1>
          <p>Manage your profile, job preferences, and account settings</p>
        </div>

        {/* Success/Error Messages */}
        {showSuccess && (
          <div className="alert alert-success">
            ✓ Settings saved successfully!
          </div>
        )}
        {showError && (
          <div className="alert alert-error">
            ⚠ Error saving settings. Please try again.
          </div>
        )}

        <div className="settings-container">
          {/* Sidebar */}
          <div className="settings-sidebar">
            <button 
              className={`sidebar-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <span className="icon">👤</span>
              <span>Profile</span>
            </button>
            <button 
              className={`sidebar-item ${activeTab === 'professional' ? 'active' : ''}`}
              onClick={() => setActiveTab('professional')}
            >
              <span className="icon">💼</span>
              <span>Professional</span>
            </button>
            <button 
              className={`sidebar-item ${activeTab === 'preferences' ? 'active' : ''}`}
              onClick={() => setActiveTab('preferences')}
            >
              <span className="icon">🎯</span>
              <span>Job Preferences</span>
            </button>
            <button 
              className={`sidebar-item ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              <span className="icon">🔔</span>
              <span>Notifications</span>
            </button>
            <button 
              className={`sidebar-item ${activeTab === 'privacy' ? 'active' : ''}`}
              onClick={() => setActiveTab('privacy')}
            >
              <span className="icon">🔒</span>
              <span>Privacy</span>
            </button>
            <button 
              className={`sidebar-item ${activeTab === 'resume' ? 'active' : ''}`}
              onClick={() => setActiveTab('resume')}
            >
              <span className="icon">📄</span>
              <span>Resume</span>
            </button>
            <button 
              className={`sidebar-item ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <span className="icon">🛡️</span>
              <span>Security</span>
            </button>
            <button 
              className={`sidebar-item ${activeTab === 'password' ? 'active' : ''}`}
              onClick={() => setActiveTab('password')}
            >
              <span className="icon">🔑</span>
              <span>Change Password</span>
            </button>
          </div>

          {/* Content Area */}
          <div className="settings-content">
            {/* Profile Settings */}
            {activeTab === 'profile' && (
              <div className="settings-section">
                <h2>Profile Information</h2>
                
                <div className="profile-picture-section">
                  <div className="profile-picture">
                    {profileSettings.profilePicturePreview ? (
                      <img src={profileSettings.profilePicturePreview} alt="Profile" />
                    ) : (
                      <div className="profile-picture-placeholder">
                        {profileSettings.firstName?.charAt(0)}{profileSettings.lastName?.charAt(0)}
                      </div>
                    )}
                  </div>
                  <button className="btn-upload" onClick={() => document.getElementById('profilePicture').click()}>
                    Upload Photo
                  </button>
                  <input
                    type="file"
                    id="profilePicture"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleProfilePictureUpload}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input
                      type="text"
                      value={profileSettings.firstName}
                      onChange={(e) => setProfileSettings({ ...profileSettings, firstName: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input
                      type="text"
                      value={profileSettings.lastName}
                      onChange={(e) => setProfileSettings({ ...profileSettings, lastName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      value={profileSettings.email}
                      onChange={(e) => setProfileSettings({ ...profileSettings, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      value={profileSettings.phone}
                      onChange={(e) => setProfileSettings({ ...profileSettings, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Date of Birth</label>
                    <input
                      type="date"
                      value={profileSettings.dateOfBirth}
                      onChange={(e) => setProfileSettings({ ...profileSettings, dateOfBirth: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Gender</label>
                    <select
                      value={profileSettings.gender}
                      onChange={(e) => setProfileSettings({ ...profileSettings, gender: e.target.value })}
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                      <option value="prefer-not">Prefer not to say</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={profileSettings.location}
                    onChange={(e) => setProfileSettings({ ...profileSettings, location: e.target.value })}
                    placeholder="City, State/Province, Country"
                  />
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <textarea
                    rows="2"
                    value={profileSettings.address}
                    onChange={(e) => setProfileSettings({ ...profileSettings, address: e.target.value })}
                    placeholder="Your full address"
                  />
                </div>

                <div className="form-group">
                  <label>About Me</label>
                  <textarea
                    rows="4"
                    value={profileSettings.about}
                    onChange={(e) => setProfileSettings({ ...profileSettings, about: e.target.value })}
                    placeholder="Tell employers about yourself, your career goals, and what makes you unique..."
                  />
                </div>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            )}

            {/* Professional Settings */}
            {activeTab === 'professional' && (
              <div className="settings-section">
                <h2>Professional Information</h2>

                <div className="form-row">
                  <div className="form-group">
                    <label>Current Job Title</label>
                    <input
                      type="text"
                      value={professionalSettings.currentTitle}
                      onChange={(e) => setProfessionalSettings({ ...professionalSettings, currentTitle: e.target.value })}
                      placeholder="e.g., Senior Software Engineer"
                    />
                  </div>
                  <div className="form-group">
                    <label>Current Company</label>
                    <input
                      type="text"
                      value={professionalSettings.currentCompany}
                      onChange={(e) => setProfessionalSettings({ ...professionalSettings, currentCompany: e.target.value })}
                      placeholder="e.g., Tech Corp"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Years of Experience</label>
                    <select
                      value={professionalSettings.yearsOfExperience}
                      onChange={(e) => setProfessionalSettings({ ...professionalSettings, yearsOfExperience: e.target.value })}
                    >
                      <option value="">Select</option>
                      <option value="0-1 years">0-1 years</option>
                      <option value="1-3 years">1-3 years</option>
                      <option value="3-5 years">3-5 years</option>
                      <option value="5-7 years">5-7 years</option>
                      <option value="7-10 years">7-10 years</option>
                      <option value="10+ years">10+ years</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Employment Type</label>
                    <select
                      value={professionalSettings.employmentType}
                      onChange={(e) => setProfessionalSettings({ ...professionalSettings, employmentType: e.target.value })}
                    >
                      <option value="full-time">Full-time</option>
                      <option value="part-time">Part-time</option>
                      <option value="contract">Contract</option>
                      <option value="freelance">Freelance</option>
                      <option value="internship">Internship</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Industry</label>
                    <input
                      type="text"
                      value={professionalSettings.industry}
                      onChange={(e) => setProfessionalSettings({ ...professionalSettings, industry: e.target.value })}
                      placeholder="e.g., Software Development"
                    />
                  </div>
                  <div className="form-group">
                    <label>Salary Expectation</label>
                    <input
                      type="text"
                      value={professionalSettings.salaryExpectation}
                      onChange={(e) => setProfessionalSettings({ ...professionalSettings, salaryExpectation: e.target.value })}
                      placeholder="e.g., $100k - $120k"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Notice Period</label>
                    <select
                      value={professionalSettings.noticePeriod}
                      onChange={(e) => setProfessionalSettings({ ...professionalSettings, noticePeriod: e.target.value })}
                    >
                      <option value="immediate">Immediate</option>
                      <option value="15 days">15 days</option>
                      <option value="30 days">30 days</option>
                      <option value="45 days">45 days</option>
                      <option value="60 days">60 days</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Remote Work Preference</label>
                    <select
                      value={professionalSettings.remotePreference}
                      onChange={(e) => setProfessionalSettings({ ...professionalSettings, remotePreference: e.target.value })}
                    >
                      <option value="remote">Remote Only</option>
                      <option value="hybrid">Hybrid</option>
                      <option value="onsite">On-site Only</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Preferred Locations</label>
                  <div className="locations-list">
                    {professionalSettings.preferredLocations.map((location, index) => (
                      <div key={index} className="location-tag">
                        {location}
                        <button onClick={() => {
                          setProfessionalSettings({
                            ...professionalSettings,
                            preferredLocations: professionalSettings.preferredLocations.filter((_, i) => i !== index)
                          });
                        }}>×</button>
                      </div>
                    ))}
                  </div>
                  <div className="add-location">
                    <input
                      type="text"
                      placeholder="Add preferred location"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && newLocation) {
                          setProfessionalSettings({
                            ...professionalSettings,
                            preferredLocations: [...professionalSettings.preferredLocations, newLocation]
                          });
                          setNewLocation('');
                        }
                      }}
                    />
                  </div>
                </div>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={professionalSettings.willingToRelocate}
                    onChange={(e) => setProfessionalSettings({ ...professionalSettings, willingToRelocate: e.target.checked })}
                  />
                  Willing to relocate for the right opportunity
                </label>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            )}

            {/* Job Preferences */}
            {activeTab === 'preferences' && (
              <div className="settings-section">
                <h2>Job Preferences</h2>

                <div className="form-group">
                  <label>Job Types</label>
                  <div className="preference-tags">
                    {['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Remote', 'On-site', 'Hybrid'].map(type => (
                      <button
                        key={type}
                        className={`preference-tag ${jobPreferences.jobTypes.includes(type) ? 'selected' : ''}`}
                        onClick={() => {
                          if (jobPreferences.jobTypes.includes(type)) {
                            removeJobType(type);
                          } else {
                            addJobType(type);
                          }
                        }}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Industries</label>
                  <div className="preference-tags">
                    {['Software Development', 'Technology', 'Finance', 'Healthcare', 'Marketing', 'Education', 'Consulting', 'E-commerce'].map(industry => (
                      <button
                        key={industry}
                        className={`preference-tag ${jobPreferences.industries.includes(industry) ? 'selected' : ''}`}
                        onClick={() => {
                          if (jobPreferences.industries.includes(industry)) {
                            removeIndustry(industry);
                          } else {
                            addIndustry(industry);
                          }
                        }}
                      >
                        {industry}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Minimum Salary ($)</label>
                    <input
                      type="number"
                      value={jobPreferences.salaryMin}
                      onChange={(e) => setJobPreferences({ ...jobPreferences, salaryMin: e.target.value })}
                      placeholder="e.g., 80000"
                    />
                  </div>
                  <div className="form-group">
                    <label>Maximum Salary ($)</label>
                    <input
                      type="number"
                      value={jobPreferences.salaryMax}
                      onChange={(e) => setJobPreferences({ ...jobPreferences, salaryMax: e.target.value })}
                      placeholder="e.g., 120000"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Preferred Locations</label>
                  <div className="locations-list">
                    {jobPreferences.locations.map((location, index) => (
                      <div key={index} className="location-tag">
                        {location}
                        <button onClick={() => removeLocation(location)}>×</button>
                      </div>
                    ))}
                  </div>
                  <div className="add-location">
                    <input
                      type="text"
                      placeholder="Add preferred location"
                      value={newPreferredLocation}
                      onChange={(e) => setNewPreferredLocation(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addLocation()}
                    />
                    <button onClick={addLocation}>Add</button>
                  </div>
                </div>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={jobPreferences.remoteOnly}
                    onChange={(e) => setJobPreferences({ ...jobPreferences, remoteOnly: e.target.checked })}
                  />
                  Show only remote jobs
                </label>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Preferences'}
                  </button>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <div className="settings-section">
                <h2>Notification Preferences</h2>

                <div className="notification-group">
                  <h3>Email Notifications</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.emailNotifications}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, emailNotifications: e.target.checked })}
                    />
                    Receive email notifications
                  </label>
                </div>

                <div className="notification-group">
                  <h3>Job Alerts</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.jobAlerts}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, jobAlerts: e.target.checked })}
                    />
                    Get alerts for new jobs matching your preferences
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.savedJobAlerts}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, savedJobAlerts: e.target.checked })}
                    />
                    Get alerts when saved jobs have updates
                  </label>
                </div>

                <div className="notification-group">
                  <h3>Application Updates</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.applicationUpdates}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, applicationUpdates: e.target.checked })}
                    />
                    Receive updates on your job applications
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.messageAlerts}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, messageAlerts: e.target.checked })}
                    />
                    Get notified when you receive messages
                  </label>
                </div>

                <div className="notification-group">
                  <h3>Profile Activity</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.profileViewAlerts}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, profileViewAlerts: e.target.checked })}
                    />
                    Get notified when employers view your profile
                  </label>
                </div>

                <div className="notification-group">
                  <h3>Newsletters</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.weeklyDigest}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, weeklyDigest: e.target.checked })}
                    />
                    Receive weekly digest of job market insights
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.marketingEmails}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, marketingEmails: e.target.checked })}
                    />
                    Receive marketing and promotional emails
                  </label>
                </div>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Preferences'}
                  </button>
                </div>
              </div>
            )}

            {/* Privacy Settings */}
            {activeTab === 'privacy' && (
              <div className="settings-section">
                <h2>Privacy Settings</h2>

                <div className="form-group">
                  <label>Profile Visibility</label>
                  <select
                    value={privacySettings.profileVisibility}
                    onChange={(e) => setPrivacySettings({ ...privacySettings, profileVisibility: e.target.value })}
                  >
                    <option value="public">Public - Visible to all employers</option>
                    <option value="registered">Registered Employers Only</option>
                    <option value="private">Private - Only show when I apply</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Contact Information Visibility</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={privacySettings.showEmail}
                      onChange={(e) => setPrivacySettings({ ...privacySettings, showEmail: e.target.checked })}
                    />
                    Show email on profile
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={privacySettings.showPhone}
                      onChange={(e) => setPrivacySettings({ ...privacySettings, showPhone: e.target.checked })}
                    />
                    Show phone number on profile
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={privacySettings.showCurrentCompany}
                      onChange={(e) => setPrivacySettings({ ...privacySettings, showCurrentCompany: e.target.checked })}
                    />
                    Show current company on profile
                  </label>
                </div>

                <div className="form-group">
                  <label>Hide Profile From Specific Companies</label>
                  <div className="exclude-companies">
                    {privacySettings.hideFromSpecificCompanies.map((company, index) => (
                      <div key={index} className="company-tag">
                        {company}
                        <button onClick={() => removeExcludeCompany(company)}>×</button>
                      </div>
                    ))}
                  </div>
                  <div className="add-company">
                    <input
                      type="text"
                      placeholder="Company name"
                      value={newExcludeCompany}
                      onChange={(e) => setNewExcludeCompany(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addExcludeCompany()}
                    />
                    <button onClick={addExcludeCompany}>Add Company</button>
                  </div>
                </div>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={privacySettings.allowRecruitersToContact}
                    onChange={(e) => setPrivacySettings({ ...privacySettings, allowRecruitersToContact: e.target.checked })}
                  />
                  Allow recruiters to contact me directly
                </label>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={privacySettings.dataSharing}
                    onChange={(e) => setPrivacySettings({ ...privacySettings, dataSharing: e.target.checked })}
                  />
                  Allow data sharing for better job matches
                </label>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Privacy Settings'}
                  </button>
                </div>
              </div>
            )}

            {/* Resume Settings */}
            {activeTab === 'resume' && (
              <div className="settings-section">
                <h2>Resume Management</h2>

                <div className="resume-upload">
                  <h3>Upload Resume</h3>
                  <div className="resume-dropzone">
                    <span className="upload-icon">📄</span>
                    <p>Drag & drop your resume here or click to browse</p>
                    <small>Supports PDF, DOC, DOCX (Max 5MB)</small>
                    <button className="btn-upload">Upload Resume</button>
                  </div>
                </div>

                <div className="saved-resumes">
                  <h3>Saved Resumes</h3>
                  <div className="resume-list">
                    <div className="resume-item">
                      <div className="resume-info">
                        <span className="resume-icon">📄</span>
                        <div>
                          <strong>John_Doe_Resume_2024.pdf</strong>
                          <small>Uploaded on Jan 15, 2024</small>
                        </div>
                      </div>
                      <div className="resume-actions">
                        <button className="btn-default">Set as Default</button>
                        <button className="btn-download">Download</button>
                        <button className="btn-delete">Delete</button>
                      </div>
                    </div>
                    <div className="resume-item">
                      <div className="resume-info">
                        <span className="resume-icon">📄</span>
                        <div>
                          <strong>John_Doe_CV_2024.pdf</strong>
                          <small>Uploaded on Dec 20, 2023</small>
                        </div>
                      </div>
                      <div className="resume-actions">
                        <button className="btn-default">Set as Default</button>
                        <button className="btn-download">Download</button>
                        <button className="btn-delete">Delete</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>Resume Visibility</label>
                  <select
                    value={resumeSettings.resumeVisibility}
                    onChange={(e) => setResumeSettings({ ...resumeSettings, resumeVisibility: e.target.value })}
                  >
                    <option value="public">Public - Visible to all employers</option>
                    <option value="private">Private - Only share when applying</option>
                  </select>
                </div>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={resumeSettings.autoFillApplications}
                    onChange={(e) => setResumeSettings({ ...resumeSettings, autoFillApplications: e.target.checked })}
                  />
                  Auto-fill job applications with my resume data
                </label>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Resume Settings'}
                  </button>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="settings-section">
                <h2>Security Settings</h2>

                <div className="form-group">
                  <label>Two-Factor Authentication</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={securitySettings.twoFactorAuth}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, twoFactorAuth: e.target.checked })}
                    />
                    Enable 2FA for extra security
                  </label>
                  {securitySettings.twoFactorAuth && (
                    <div className="twofa-setup">
                      <button className="btn-setup">Set up 2FA</button>
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Login Alerts</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={securitySettings.loginAlerts}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, loginAlerts: e.target.checked })}
                    />
                    Receive email alerts for new login attempts
                  </label>
                </div>

                <div className="form-group">
                  <label>Session Timeout</label>
                  <select
                    value={securitySettings.sessionTimeout}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, sessionTimeout: e.target.value })}
                  >
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="120">2 hours</option>
                    <option value="480">8 hours</option>
                  </select>
                </div>

                <div className="connected-devices">
                  <h3>Connected Devices</h3>
                  <div className="device-list">
                    <div className="device-item">
                      <div>
                        <strong>Chrome on Windows</strong>
                        <div>Last active: Today, 2:30 PM</div>
                      </div>
                      <button className="btn-remove">Remove</button>
                    </div>
                    <div className="device-item">
                      <div>
                        <strong>Safari on iPhone</strong>
                        <div>Last active: Yesterday, 8:15 PM</div>
                      </div>
                      <button className="btn-remove">Remove</button>
                    </div>
                  </div>
                </div>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Security Settings'}
                  </button>
                </div>
              </div>
            )}

            {/* Change Password */}
            {activeTab === 'password' && (
              <div className="settings-section">
                <h2>Change Password</h2>

                <div className="form-group">
                  <label>Current Password</label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                  />
                </div>

                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                  />
                  <small>Password must be at least 8 characters</small>
                </div>

                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                  />
                </div>

                <div className="password-requirements">
                  <h4>Password Requirements:</h4>
                  <ul>
                    <li>✓ At least 8 characters long</li>
                    <li>✓ Contains uppercase and lowercase letters</li>
                    <li>✓ Contains at least one number</li>
                    <li>✓ Contains at least one special character</li>
                  </ul>
                </div>

                <div className="form-actions">
                  <button className="btn-save" onClick={handlePasswordChange} disabled={loading}>
                    {loading ? 'Updating...' : 'Change Password'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .jobseeker-settings {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }

        .settings-header {
          margin-bottom: 30px;
        }

        .settings-header h1 {
          margin: 0 0 10px 0;
          color: #333;
        }

        .settings-header p {
          color: #666;
          margin: 0;
        }

        .alert {
          padding: 15px;
          margin-bottom: 20px;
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

        .settings-container {
          display: flex;
          gap: 30px;
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .settings-sidebar {
          width: 260px;
          background: #f8f9fa;
          padding: 20px 0;
          border-right: 1px solid #e0e0e0;
        }

        .sidebar-item {
          width: 100%;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 14px;
          color: #555;
          transition: all 0.3s;
        }

        .sidebar-item:hover {
          background: #e9ecef;
        }

        .sidebar-item.active {
          background: #e3f2fd;
          color: #2196F3;
          border-right: 3px solid #2196F3;
        }

        .sidebar-item .icon {
          font-size: 20px;
        }

        .settings-content {
          flex: 1;
          padding: 30px;
        }

        .settings-section {
          max-width: 800px;
        }

        .settings-section h2 {
          margin: 0 0 25px 0;
          color: #333;
          font-size: 24px;
        }

        .settings-section h3 {
          margin: 20px 0 15px 0;
          color: #555;
          font-size: 18px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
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

        .form-group small {
          display: block;
          margin-top: 5px;
          color: #666;
          font-size: 12px;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
          cursor: pointer;
        }

        .checkbox-label input {
          width: auto;
        }

        .profile-picture-section {
          text-align: center;
          margin-bottom: 30px;
        }

        .profile-picture {
          width: 120px;
          height: 120px;
          margin: 0 auto 15px;
        }

        .profile-picture img,
        .profile-picture-placeholder {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
        }

        .profile-picture-placeholder {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 48px;
          font-weight: bold;
        }

        .btn-upload {
          padding: 8px 16px;
          background: #2196F3;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }

        .locations-list,
        .exclude-companies {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 10px;
        }

        .location-tag,
        .company-tag {
          background: #e3f2fd;
          padding: 5px 10px;
          border-radius: 5px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .location-tag button,
        .company-tag button {
          background: none;
          border: none;
          cursor: pointer;
          color: #f44336;
        }

        .add-location,
        .add-company {
          display: flex;
          gap: 10px;
        }

        .add-location input,
        .add-company input {
          flex: 1;
          padding: 8px;
          border: 1px solid #ddd;
          border-radius: 5px;
        }

        .add-location button,
        .add-company button {
          padding: 8px 16px;
          background: #4CAF50;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }

        .preference-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .preference-tag {
          padding: 8px 16px;
          background: #f0f0f0;
          border: 1px solid #ddd;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.3s;
        }

        .preference-tag.selected {
          background: #2196F3;
          color: white;
          border-color: #2196F3;
        }

        .notification-group {
          margin-bottom: 25px;
          padding-bottom: 20px;
          border-bottom: 1px solid #f0f0f0;
        }

        .resume-dropzone {
          border: 2px dashed #ddd;
          border-radius: 10px;
          padding: 40px;
          text-align: center;
          background: #fafafa;
        }

        .upload-icon {
          font-size: 48px;
          display: block;
          margin-bottom: 10px;
        }

        .resume-list {
          margin-top: 20px;
        }

        .resume-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 8px;
          margin-bottom: 10px;
        }

        .resume-info {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .resume-icon {
          font-size: 24px;
        }

        .resume-info small {
          display: block;
          color: #666;
          font-size: 12px;
        }

        .resume-actions {
          display: flex;
          gap: 10px;
        }

        .btn-default,
        .btn-download,
        .btn-delete,
        .btn-setup,
        .btn-remove {
          padding: 6px 12px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
        }

        .btn-default {
          background: #2196F3;
          color: white;
        }

        .btn-download {
          background: #4CAF50;
          color: white;
        }

        .btn-delete,
        .btn-remove {
          background: #f44336;
          color: white;
        }

        .btn-setup {
          background: #FF9800;
          color: white;
          margin-top: 10px;
        }

        .device-list {
          margin-top: 15px;
        }

        .device-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 8px;
          margin-bottom: 10px;
        }

        .password-requirements {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 5px;
          margin: 20px 0;
        }

        .password-requirements ul {
          margin: 10px 0 0 20px;
          color: #666;
        }

        .form-actions {
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #f0f0f0;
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

        @media (max-width: 768px) {
          .settings-container {
            flex-direction: column;
          }
          
          .settings-sidebar {
            width: 100%;
            display: flex;
            overflow-x: auto;
            border-right: none;
            border-bottom: 1px solid #e0e0e0;
            padding: 10px;
          }
          
          .sidebar-item {
            white-space: nowrap;
            width: auto;
          }
          
          .form-row {
            grid-template-columns: 1fr;
          }
          
          .resume-item {
            flex-direction: column;
            gap: 10px;
          }
          
          .resume-actions {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </DashboardLayout>
  );
};

export default JobSeekerSettings;