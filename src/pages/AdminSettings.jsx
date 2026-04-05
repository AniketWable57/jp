import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/DashboardLayout';

const AdminSettings = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  // General Settings
  const [generalSettings, setGeneralSettings] = useState({
    siteName: 'JobPortal',
    siteDescription: 'Find your dream job or hire the best talent',
    siteLogo: null,
    siteFavicon: null,
    contactEmail: 'admin@jobportal.com',
    contactPhone: '+1 (555) 123-4567',
    address: '123 Business Ave, Suite 100, New York, NY 10001',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    language: 'en',
    maintenanceMode: false,
    maintenanceMessage: 'We are currently under maintenance. Please check back soon.'
  });

  // Platform Settings
  const [platformSettings, setPlatformSettings] = useState({
    userRegistration: true,
    emailVerification: true,
    adminApproval: false,
    jobPostingApproval: true,
    maxJobPostingsPerCompany: 50,
    maxResumeSize: 5, // MB
    allowedFileTypes: ['pdf', 'doc', 'docx'],
    jobPostingDuration: 30, // days
    autoArchiveJobs: true,
    applicationLimitPerJob: 500,
    featuredJobPrice: 49.99,
    urgentJobPrice: 29.99
  });

  // Email Settings
  const [emailSettings, setEmailSettings] = useState({
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    smtpUser: 'noreply@jobportal.com',
    smtpPassword: '********',
    encryption: 'tls',
    fromEmail: 'noreply@jobportal.com',
    fromName: 'JobPortal Team',
    welcomeEmail: true,
    jobAlertEmail: true,
    applicationUpdateEmail: true,
    newsletterEnabled: true
  });

  // Payment Settings
  const [paymentSettings, setPaymentSettings] = useState({
    currency: 'USD',
    stripeEnabled: true,
    stripePublicKey: 'pk_test_xxxxx',
    stripeSecretKey: 'sk_test_xxxxx',
    paypalEnabled: false,
    paypalClientId: '',
    paypalSecret: '',
    razorpayEnabled: false,
    razorpayKeyId: '',
    razorpayKeySecret: '',
    taxRate: 0,
    enableInvoices: true,
    invoicePrefix: 'INV-'
  });

  // Security Settings
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    passwordExpiry: 90, // days
    minPasswordLength: 8,
    requireSpecialChar: true,
    requireNumber: true,
    loginAttempts: 5,
    lockoutDuration: 30, // minutes
    sessionTimeout: 60, // minutes
    ipWhitelist: [],
    blacklistedIPs: [],
    enableCaptcha: true,
    captchaSiteKey: '',
    captchaSecretKey: ''
  });

  // User Management Settings
  const [userSettings, setUserSettings] = useState({
    allowUserDeletion: true,
    allowUserDeactivation: true,
    defaultUserRole: 'jobseeker',
    maxUsersPerCompany: 10,
    requireProfileCompletion: false,
    profileCompletionThreshold: 80,
    inactivityTimeout: 180, // days
    autoDeleteInactiveUsers: false
  });

  // Content Moderation
  const [moderationSettings, setModerationSettings] = useState({
    moderateJobPosts: true,
    moderateCompanyProfiles: true,
    moderateUserProfiles: false,
    profanityFilter: true,
    bannedWords: ['spam', 'scam', 'illegal'],
    autoFlagSuspicious: true,
    requireModeratorApproval: false,
    contentReviewQueue: true
  });

  // API Settings
  const [apiSettings, setApiSettings] = useState({
    enableAPI: true,
    apiRateLimit: 1000, // requests per hour
    apiKeyRequired: true,
    apiKeys: [],
    webhookUrl: '',
    webhookEvents: ['job.posted', 'user.registered', 'application.submitted']
  });

  // New IP input
  const [newIpWhitelist, setNewIpWhitelist] = useState('');
  const [newBlacklistedIp, setNewBlacklistedIp] = useState('');
  const [newBannedWord, setNewBannedWord] = useState('');
  const [newApiKey, setNewApiKey] = useState({ name: '', key: '' });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = () => {
    const savedSettings = localStorage.getItem('adminSettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setGeneralSettings(settings.general || generalSettings);
      setPlatformSettings(settings.platform || platformSettings);
      setEmailSettings(settings.email || emailSettings);
      setPaymentSettings(settings.payment || paymentSettings);
      setSecuritySettings(settings.security || securitySettings);
      setUserSettings(settings.users || userSettings);
      setModerationSettings(settings.moderation || moderationSettings);
      setApiSettings(settings.api || apiSettings);
    }
  };

  const saveSettings = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const allSettings = {
        general: generalSettings,
        platform: platformSettings,
        email: emailSettings,
        payment: paymentSettings,
        security: securitySettings,
        users: userSettings,
        moderation: moderationSettings,
        api: apiSettings
      };
      
      localStorage.setItem('adminSettings', JSON.stringify(allSettings));
      
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  const addIpWhitelist = () => {
    if (newIpWhitelist && !securitySettings.ipWhitelist.includes(newIpWhitelist)) {
      setSecuritySettings({
        ...securitySettings,
        ipWhitelist: [...securitySettings.ipWhitelist, newIpWhitelist]
      });
      setNewIpWhitelist('');
    }
  };

  const removeIpWhitelist = (ip) => {
    setSecuritySettings({
      ...securitySettings,
      ipWhitelist: securitySettings.ipWhitelist.filter(i => i !== ip)
    });
  };

  const addBlacklistedIp = () => {
    if (newBlacklistedIp && !securitySettings.blacklistedIPs.includes(newBlacklistedIp)) {
      setSecuritySettings({
        ...securitySettings,
        blacklistedIPs: [...securitySettings.blacklistedIPs, newBlacklistedIp]
      });
      setNewBlacklistedIp('');
    }
  };

  const removeBlacklistedIp = (ip) => {
    setSecuritySettings({
      ...securitySettings,
      blacklistedIPs: securitySettings.blacklistedIPs.filter(i => i !== ip)
    });
  };

  const addBannedWord = () => {
    if (newBannedWord && !moderationSettings.bannedWords.includes(newBannedWord)) {
      setModerationSettings({
        ...moderationSettings,
        bannedWords: [...moderationSettings.bannedWords, newBannedWord]
      });
      setNewBannedWord('');
    }
  };

  const removeBannedWord = (word) => {
    setModerationSettings({
      ...moderationSettings,
      bannedWords: moderationSettings.bannedWords.filter(w => w !== word)
    });
  };

  const generateApiKey = () => {
    const key = 'api_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    if (newApiKey.name) {
      setApiSettings({
        ...apiSettings,
        apiKeys: [...apiSettings.apiKeys, { name: newApiKey.name, key: key, created: new Date().toISOString() }]
      });
      setNewApiKey({ name: '', key: '' });
    }
  };

  const removeApiKey = (index) => {
    setApiSettings({
      ...apiSettings,
      apiKeys: apiSettings.apiKeys.filter((_, i) => i !== index)
    });
  };

  return (
    <DashboardLayout>
      <div className="admin-settings">
        <div className="settings-header">
          <h1>Admin Settings</h1>
          <p>Configure platform settings, security, and system preferences</p>
        </div>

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
          <div className="settings-sidebar">
            <button className={`sidebar-item ${activeTab === 'general' ? 'active' : ''}`} onClick={() => setActiveTab('general')}>
              <span className="icon">⚙️</span>
              <span>General</span>
            </button>
            <button className={`sidebar-item ${activeTab === 'platform' ? 'active' : ''}`} onClick={() => setActiveTab('platform')}>
              <span className="icon">🌐</span>
              <span>Platform</span>
            </button>
            <button className={`sidebar-item ${activeTab === 'email' ? 'active' : ''}`} onClick={() => setActiveTab('email')}>
              <span className="icon">📧</span>
              <span>Email</span>
            </button>
            <button className={`sidebar-item ${activeTab === 'payment' ? 'active' : ''}`} onClick={() => setActiveTab('payment')}>
              <span className="icon">💰</span>
              <span>Payment</span>
            </button>
            <button className={`sidebar-item ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
              <span className="icon">🔒</span>
              <span>Security</span>
            </button>
            <button className={`sidebar-item ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
              <span className="icon">👥</span>
              <span>Users</span>
            </button>
            <button className={`sidebar-item ${activeTab === 'moderation' ? 'active' : ''}`} onClick={() => setActiveTab('moderation')}>
              <span className="icon">🛡️</span>
              <span>Moderation</span>
            </button>
            <button className={`sidebar-item ${activeTab === 'api' ? 'active' : ''}`} onClick={() => setActiveTab('api')}>
              <span className="icon">🔌</span>
              <span>API</span>
            </button>
          </div>

          <div className="settings-content">
            {/* General Settings */}
            {activeTab === 'general' && (
              <div className="settings-section">
                <h2>General Settings</h2>
                
                <div className="form-group">
                  <label>Site Name</label>
                  <input
                    type="text"
                    value={generalSettings.siteName}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, siteName: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Site Description</label>
                  <textarea
                    rows="2"
                    value={generalSettings.siteDescription}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, siteDescription: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Contact Email</label>
                  <input
                    type="email"
                    value={generalSettings.contactEmail}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, contactEmail: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Contact Phone</label>
                  <input
                    type="tel"
                    value={generalSettings.contactPhone}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, contactPhone: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <textarea
                    rows="2"
                    value={generalSettings.address}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, address: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Timezone</label>
                    <select
                      value={generalSettings.timezone}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, timezone: e.target.value })}
                    >
                      <option value="America/New_York">Eastern Time (ET)</option>
                      <option value="America/Chicago">Central Time (CT)</option>
                      <option value="America/Denver">Mountain Time (MT)</option>
                      <option value="America/Los_Angeles">Pacific Time (PT)</option>
                      <option value="Europe/London">GMT (London)</option>
                      <option value="Asia/Tokyo">Japan Time (JST)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Date Format</label>
                    <select
                      value={generalSettings.dateFormat}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, dateFormat: e.target.value })}
                    >
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Maintenance Mode</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={generalSettings.maintenanceMode}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, maintenanceMode: e.target.checked })}
                    />
                    Enable maintenance mode
                  </label>
                  {generalSettings.maintenanceMode && (
                    <div className="form-group">
                      <label>Maintenance Message</label>
                      <textarea
                        rows="2"
                        value={generalSettings.maintenanceMessage}
                        onChange={(e) => setGeneralSettings({ ...generalSettings, maintenanceMessage: e.target.value })}
                      />
                    </div>
                  )}
                </div>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            )}

            {/* Platform Settings */}
            {activeTab === 'platform' && (
              <div className="settings-section">
                <h2>Platform Settings</h2>

                <div className="form-group">
                  <label>User Registration</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={platformSettings.userRegistration}
                      onChange={(e) => setPlatformSettings({ ...platformSettings, userRegistration: e.target.checked })}
                    />
                    Allow new user registrations
                  </label>
                </div>

                <div className="form-group">
                  <label>Email Verification</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={platformSettings.emailVerification}
                      onChange={(e) => setPlatformSettings({ ...platformSettings, emailVerification: e.target.checked })}
                    />
                    Require email verification
                  </label>
                </div>

                <div className="form-group">
                  <label>Admin Approval</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={platformSettings.adminApproval}
                      onChange={(e) => setPlatformSettings({ ...platformSettings, adminApproval: e.target.checked })}
                    />
                    Require admin approval for new accounts
                  </label>
                </div>

                <div className="form-group">
                  <label>Job Posting Approval</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={platformSettings.jobPostingApproval}
                      onChange={(e) => setPlatformSettings({ ...platformSettings, jobPostingApproval: e.target.checked })}
                    />
                    Require approval for job postings
                  </label>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Max Job Postings Per Company</label>
                    <input
                      type="number"
                      value={platformSettings.maxJobPostingsPerCompany}
                      onChange={(e) => setPlatformSettings({ ...platformSettings, maxJobPostingsPerCompany: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Max Resume Size (MB)</label>
                    <input
                      type="number"
                      value={platformSettings.maxResumeSize}
                      onChange={(e) => setPlatformSettings({ ...platformSettings, maxResumeSize: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Job Posting Duration (days)</label>
                    <input
                      type="number"
                      value={platformSettings.jobPostingDuration}
                      onChange={(e) => setPlatformSettings({ ...platformSettings, jobPostingDuration: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Application Limit Per Job</label>
                    <input
                      type="number"
                      value={platformSettings.applicationLimitPerJob}
                      onChange={(e) => setPlatformSettings({ ...platformSettings, applicationLimitPerJob: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Featured Job Price ($)</label>
                    <input
                      type="number"
                      value={platformSettings.featuredJobPrice}
                      onChange={(e) => setPlatformSettings({ ...platformSettings, featuredJobPrice: parseFloat(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Urgent Job Price ($)</label>
                    <input
                      type="number"
                      value={platformSettings.urgentJobPrice}
                      onChange={(e) => setPlatformSettings({ ...platformSettings, urgentJobPrice: parseFloat(e.target.value) })}
                    />
                  </div>
                </div>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={platformSettings.autoArchiveJobs}
                    onChange={(e) => setPlatformSettings({ ...platformSettings, autoArchiveJobs: e.target.checked })}
                  />
                  Auto-archive expired jobs
                </label>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            )}

            {/* Email Settings */}
            {activeTab === 'email' && (
              <div className="settings-section">
                <h2>Email Settings</h2>

                <div className="form-row">
                  <div className="form-group">
                    <label>SMTP Host</label>
                    <input
                      type="text"
                      value={emailSettings.smtpHost}
                      onChange={(e) => setEmailSettings({ ...emailSettings, smtpHost: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>SMTP Port</label>
                    <input
                      type="text"
                      value={emailSettings.smtpPort}
                      onChange={(e) => setEmailSettings({ ...emailSettings, smtpPort: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>SMTP Username</label>
                    <input
                      type="text"
                      value={emailSettings.smtpUser}
                      onChange={(e) => setEmailSettings({ ...emailSettings, smtpUser: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>SMTP Password</label>
                    <input
                      type="password"
                      value={emailSettings.smtpPassword}
                      onChange={(e) => setEmailSettings({ ...emailSettings, smtpPassword: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>From Email</label>
                    <input
                      type="email"
                      value={emailSettings.fromEmail}
                      onChange={(e) => setEmailSettings({ ...emailSettings, fromEmail: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>From Name</label>
                    <input
                      type="text"
                      value={emailSettings.fromName}
                      onChange={(e) => setEmailSettings({ ...emailSettings, fromName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Encryption</label>
                  <select
                    value={emailSettings.encryption}
                    onChange={(e) => setEmailSettings({ ...emailSettings, encryption: e.target.value })}
                  >
                    <option value="tls">TLS</option>
                    <option value="ssl">SSL</option>
                    <option value="none">None</option>
                  </select>
                </div>

                <div className="form-group">
                  <h3>Email Notifications</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={emailSettings.welcomeEmail}
                      onChange={(e) => setEmailSettings({ ...emailSettings, welcomeEmail: e.target.checked })}
                    />
                    Send welcome email to new users
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={emailSettings.jobAlertEmail}
                      onChange={(e) => setEmailSettings({ ...emailSettings, jobAlertEmail: e.target.checked })}
                    />
                    Send job alert emails
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={emailSettings.applicationUpdateEmail}
                      onChange={(e) => setEmailSettings({ ...emailSettings, applicationUpdateEmail: e.target.checked })}
                    />
                    Send application update emails
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={emailSettings.newsletterEnabled}
                      onChange={(e) => setEmailSettings({ ...emailSettings, newsletterEnabled: e.target.checked })}
                    />
                    Enable newsletter emails
                  </label>
                </div>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            )}

            {/* Payment Settings */}
            {activeTab === 'payment' && (
              <div className="settings-section">
                <h2>Payment Settings</h2>

                <div className="form-group">
                  <label>Currency</label>
                  <select
                    value={paymentSettings.currency}
                    onChange={(e) => setPaymentSettings({ ...paymentSettings, currency: e.target.value })}
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="CAD">CAD ($)</option>
                    <option value="AUD">AUD ($)</option>
                    <option value="JPY">JPY (¥)</option>
                  </select>
                </div>

                <div className="form-group">
                  <h3>Stripe</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={paymentSettings.stripeEnabled}
                      onChange={(e) => setPaymentSettings({ ...paymentSettings, stripeEnabled: e.target.checked })}
                    />
                    Enable Stripe Payments
                  </label>
                  {paymentSettings.stripeEnabled && (
                    <>
                      <div className="form-group">
                        <label>Stripe Public Key</label>
                        <input
                          type="text"
                          value={paymentSettings.stripePublicKey}
                          onChange={(e) => setPaymentSettings({ ...paymentSettings, stripePublicKey: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Stripe Secret Key</label>
                        <input
                          type="password"
                          value={paymentSettings.stripeSecretKey}
                          onChange={(e) => setPaymentSettings({ ...paymentSettings, stripeSecretKey: e.target.value })}
                        />
                      </div>
                    </>
                  )}
                </div>

                <div className="form-group">
                  <h3>PayPal</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={paymentSettings.paypalEnabled}
                      onChange={(e) => setPaymentSettings({ ...paymentSettings, paypalEnabled: e.target.checked })}
                    />
                    Enable PayPal Payments
                  </label>
                  {paymentSettings.paypalEnabled && (
                    <>
                      <div className="form-group">
                        <label>PayPal Client ID</label>
                        <input
                          type="text"
                          value={paymentSettings.paypalClientId}
                          onChange={(e) => setPaymentSettings({ ...paymentSettings, paypalClientId: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>PayPal Secret</label>
                        <input
                          type="password"
                          value={paymentSettings.paypalSecret}
                          onChange={(e) => setPaymentSettings({ ...paymentSettings, paypalSecret: e.target.value })}
                        />
                      </div>
                    </>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Tax Rate (%)</label>
                    <input
                      type="number"
                      value={paymentSettings.taxRate}
                      onChange={(e) => setPaymentSettings({ ...paymentSettings, taxRate: parseFloat(e.target.value) })}
                    />
                  </div>
                </div>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={paymentSettings.enableInvoices}
                    onChange={(e) => setPaymentSettings({ ...paymentSettings, enableInvoices: e.target.checked })}
                  />
                  Enable automatic invoice generation
                </label>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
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
                    Enforce 2FA for admin accounts
                  </label>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Password Expiry (days)</label>
                    <input
                      type="number"
                      value={securitySettings.passwordExpiry}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, passwordExpiry: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Min Password Length</label>
                    <input
                      type="number"
                      value={securitySettings.minPasswordLength}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, minPasswordLength: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Login Attempts</label>
                    <input
                      type="number"
                      value={securitySettings.loginAttempts}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, loginAttempts: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Lockout Duration (minutes)</label>
                    <input
                      type="number"
                      value={securitySettings.lockoutDuration}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, lockoutDuration: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Session Timeout (minutes)</label>
                  <input
                    type="number"
                    value={securitySettings.sessionTimeout}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, sessionTimeout: parseInt(e.target.value) })}
                  />
                </div>

                <div className="form-group">
                  <label>IP Whitelist</label>
                  <div className="ip-list">
                    {securitySettings.ipWhitelist.map((ip, index) => (
                      <div key={index} className="ip-tag">
                        {ip}
                        <button onClick={() => removeIpWhitelist(ip)}>×</button>
                      </div>
                    ))}
                  </div>
                  <div className="add-ip">
                    <input
                      type="text"
                      placeholder="Enter IP address"
                      value={newIpWhitelist}
                      onChange={(e) => setNewIpWhitelist(e.target.value)}
                    />
                    <button onClick={addIpWhitelist}>Add IP</button>
                  </div>
                </div>

                <div className="form-group">
                  <label>Blacklisted IPs</label>
                  <div className="ip-list">
                    {securitySettings.blacklistedIPs.map((ip, index) => (
                      <div key={index} className="ip-tag blacklisted">
                        {ip}
                        <button onClick={() => removeBlacklistedIp(ip)}>×</button>
                      </div>
                    ))}
                  </div>
                  <div className="add-ip">
                    <input
                      type="text"
                      placeholder="Enter IP address"
                      value={newBlacklistedIp}
                      onChange={(e) => setNewBlacklistedIp(e.target.value)}
                    />
                    <button onClick={addBlacklistedIp}>Add IP</button>
                  </div>
                </div>

                <div className="form-group">
                  <label>reCAPTCHA</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={securitySettings.enableCaptcha}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, enableCaptcha: e.target.checked })}
                    />
                    Enable reCAPTCHA on forms
                  </label>
                  {securitySettings.enableCaptcha && (
                    <>
                      <div className="form-group">
                        <label>reCAPTCHA Site Key</label>
                        <input
                          type="text"
                          value={securitySettings.captchaSiteKey}
                          onChange={(e) => setSecuritySettings({ ...securitySettings, captchaSiteKey: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>reCAPTCHA Secret Key</label>
                        <input
                          type="password"
                          value={securitySettings.captchaSecretKey}
                          onChange={(e) => setSecuritySettings({ ...securitySettings, captchaSecretKey: e.target.value })}
                        />
                      </div>
                    </>
                  )}
                </div>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            )}

            {/* User Settings */}
            {activeTab === 'users' && (
              <div className="settings-section">
                <h2>User Management</h2>

                <div className="form-group">
                  <label>Default User Role</label>
                  <select
                    value={userSettings.defaultUserRole}
                    onChange={(e) => setUserSettings({ ...userSettings, defaultUserRole: e.target.value })}
                  >
                    <option value="jobseeker">Job Seeker</option>
                    <option value="company">Company</option>
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Max Users Per Company</label>
                    <input
                      type="number"
                      value={userSettings.maxUsersPerCompany}
                      onChange={(e) => setUserSettings({ ...userSettings, maxUsersPerCompany: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Inactivity Timeout (days)</label>
                    <input
                      type="number"
                      value={userSettings.inactivityTimeout}
                      onChange={(e) => setUserSettings({ ...userSettings, inactivityTimeout: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Profile Completion Threshold (%)</label>
                  <input
                    type="number"
                    value={userSettings.profileCompletionThreshold}
                    onChange={(e) => setUserSettings({ ...userSettings, profileCompletionThreshold: parseInt(e.target.value) })}
                  />
                </div>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={userSettings.allowUserDeletion}
                    onChange={(e) => setUserSettings({ ...userSettings, allowUserDeletion: e.target.checked })}
                  />
                  Allow users to delete their accounts
                </label>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={userSettings.allowUserDeactivation}
                    onChange={(e) => setUserSettings({ ...userSettings, allowUserDeactivation: e.target.checked })}
                  />
                  Allow users to deactivate their accounts
                </label>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={userSettings.requireProfileCompletion}
                    onChange={(e) => setUserSettings({ ...userSettings, requireProfileCompletion: e.target.checked })}
                  />
                  Require profile completion before applying
                </label>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={userSettings.autoDeleteInactiveUsers}
                    onChange={(e) => setUserSettings({ ...userSettings, autoDeleteInactiveUsers: e.target.checked })}
                  />
                  Auto-delete inactive users
                </label>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            )}

            {/* Moderation Settings */}
            {activeTab === 'moderation' && (
              <div className="settings-section">
                <h2>Content Moderation</h2>

                <div className="form-group">
                  <h3>Moderation Queue</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={moderationSettings.moderateJobPosts}
                      onChange={(e) => setModerationSettings({ ...moderationSettings, moderateJobPosts: e.target.checked })}
                    />
                    Moderate job posts before publishing
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={moderationSettings.moderateCompanyProfiles}
                      onChange={(e) => setModerationSettings({ ...moderationSettings, moderateCompanyProfiles: e.target.checked })}
                    />
                    Moderate company profiles
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={moderationSettings.moderateUserProfiles}
                      onChange={(e) => setModerationSettings({ ...moderationSettings, moderateUserProfiles: e.target.checked })}
                    />
                    Moderate user profiles
                  </label>
                </div>

                <div className="form-group">
                  <label>Profanity Filter</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={moderationSettings.profanityFilter}
                      onChange={(e) => setModerationSettings({ ...moderationSettings, profanityFilter: e.target.checked })}
                    />
                    Enable profanity filter
                  </label>
                </div>

                <div className="form-group">
                  <label>Banned Words</label>
                  <div className="banned-words">
                    {moderationSettings.bannedWords.map((word, index) => (
                      <div key={index} className="word-tag">
                        {word}
                        <button onClick={() => removeBannedWord(word)}>×</button>
                      </div>
                    ))}
                  </div>
                  <div className="add-word">
                    <input
                      type="text"
                      placeholder="Add banned word"
                      value={newBannedWord}
                      onChange={(e) => setNewBannedWord(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addBannedWord()}
                    />
                    <button onClick={addBannedWord}>Add Word</button>
                  </div>
                </div>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={moderationSettings.autoFlagSuspicious}
                    onChange={(e) => setModerationSettings({ ...moderationSettings, autoFlagSuspicious: e.target.checked })}
                  />
                  Auto-flag suspicious content
                </label>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={moderationSettings.requireModeratorApproval}
                    onChange={(e) => setModerationSettings({ ...moderationSettings, requireModeratorApproval: e.target.checked })}
                  />
                  Require moderator approval for all content
                </label>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            )}

            {/* API Settings */}
            {activeTab === 'api' && (
              <div className="settings-section">
                <h2>API Settings</h2>

                <div className="form-group">
                  <label>Enable API</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={apiSettings.enableAPI}
                      onChange={(e) => setApiSettings({ ...apiSettings, enableAPI: e.target.checked })}
                    />
                    Enable REST API access
                  </label>
                </div>

                {apiSettings.enableAPI && (
                  <>
                    <div className="form-group">
                      <label>API Rate Limit (requests per hour)</label>
                      <input
                        type="number"
                        value={apiSettings.apiRateLimit}
                        onChange={(e) => setApiSettings({ ...apiSettings, apiRateLimit: parseInt(e.target.value) })}
                      />
                    </div>

                    <div className="form-group">
                      <h3>API Keys</h3>
                      <div className="api-keys-list">
                        {apiSettings.apiKeys.map((key, index) => (
                          <div key={index} className="api-key-item">
                            <div>
                              <strong>{key.name}</strong>
                              <div className="api-key">{key.key}</div>
                              <small>Created: {new Date(key.created).toLocaleDateString()}</small>
                            </div>
                            <button onClick={() => removeApiKey(index)} className="btn-delete">Revoke</button>
                          </div>
                        ))}
                      </div>
                      <div className="add-api-key">
                        <input
                          type="text"
                          placeholder="Key name"
                          value={newApiKey.name}
                          onChange={(e) => setNewApiKey({ ...newApiKey, name: e.target.value })}
                        />
                        <button onClick={generateApiKey}>Generate API Key</button>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Webhook URL</label>
                      <input
                        type="url"
                        value={apiSettings.webhookUrl}
                        onChange={(e) => setApiSettings({ ...apiSettings, webhookUrl: e.target.value })}
                        placeholder="https://your-server.com/webhook"
                      />
                    </div>
                  </>
                )}

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .admin-settings {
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

        .ip-list,
        .banned-words,
        .api-keys-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 10px;
        }

        .ip-tag,
        .word-tag {
          background: #e3f2fd;
          padding: 5px 10px;
          border-radius: 5px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .ip-tag.blacklisted {
          background: #ffebee;
          color: #f44336;
        }

        .ip-tag button,
        .word-tag button {
          background: none;
          border: none;
          cursor: pointer;
          color: #f44336;
        }

        .add-ip,
        .add-word,
        .add-api-key {
          display: flex;
          gap: 10px;
          margin-top: 10px;
        }

        .add-ip input,
        .add-word input,
        .add-api-key input {
          flex: 1;
          padding: 8px;
          border: 1px solid #ddd;
          border-radius: 5px;
        }

        .add-ip button,
        .add-word button,
        .add-api-key button {
          padding: 8px 16px;
          background: #4CAF50;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }

        .api-key-item {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }

        .api-key {
          font-family: monospace;
          font-size: 12px;
          color: #666;
          margin-top: 5px;
        }

        .btn-delete {
          padding: 6px 12px;
          background: #f44336;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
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
        }
      `}</style>
    </DashboardLayout>
  );
};

export default AdminSettings;