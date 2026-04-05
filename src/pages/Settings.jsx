import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/DashboardLayout';

const Settings = () => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  // General Settings
  const [generalSettings, setGeneralSettings] = useState({
    companyName: '',
    companyEmail: '',
    companyPhone: '',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    language: 'en',
    currency: 'USD'
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    newApplicationAlert: true,
    interviewScheduleAlert: true,
    messageAlert: true,
    jobPostingUpdates: true,
    weeklyDigest: false,
    marketingEmails: false,
    applicationStatusChange: true,
    candidateResponseAlert: true
  });

  // Privacy & Security
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    showEmailOnProfile: true,
    showPhoneOnProfile: false,
    twoFactorAuth: false,
    sessionTimeout: '60',
    ipWhitelisting: false,
    ipAddresses: []
  });

  // Billing & Subscription
  const [billingSettings, setBillingSettings] = useState({
    plan: 'professional',
    billingEmail: '',
    billingAddress: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
    taxId: '',
    autoRenew: true,
    paymentMethod: 'credit_card',
    cardLast4: '4242',
    cardExpiry: '12/2025'
  });

  // API & Integrations
  const [integrationSettings, setIntegrationSettings] = useState({
    apiEnabled: false,
    apiKey: '',
    webhookUrl: '',
    slackIntegration: false,
    slackWebhook: '',
    zapierIntegration: false,
    zapierWebhook: '',
    calendarIntegration: 'google',
    googleCalendarConnected: false
  });

  // Team & Access
  const [teamSettings, setTeamSettings] = useState({
    allowTeamAccess: true,
    maxTeamMembers: 10,
    teamMembers: [
      { id: 1, email: 'admin@company.com', role: 'admin', status: 'active' },
      { id: 2, email: 'recruiter@company.com', role: 'recruiter', status: 'active' }
    ],
    defaultRole: 'recruiter',
    requireApproval: false
  });

  const [newTeamMember, setNewTeamMember] = useState({ email: '', role: 'recruiter' });
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = () => {
    const savedSettings = localStorage.getItem('companySettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setGeneralSettings(settings.general || generalSettings);
      setNotificationSettings(settings.notifications || notificationSettings);
      setPrivacySettings(settings.privacy || privacySettings);
      setBillingSettings(settings.billing || billingSettings);
      setIntegrationSettings(settings.integrations || integrationSettings);
      setTeamSettings(settings.team || teamSettings);
    } else {
      // Set mock data
      setGeneralSettings({
        ...generalSettings,
        companyName: user?.name || 'Tech Corp',
        companyEmail: user?.email || 'admin@techcorp.com',
        companyPhone: '+1 (555) 123-4567'
      });
      setBillingSettings({
        ...billingSettings,
        billingEmail: user?.email || 'billing@techcorp.com'
      });
    }
  };

  const saveSettings = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const allSettings = {
        general: generalSettings,
        notifications: notificationSettings,
        privacy: privacySettings,
        billing: billingSettings,
        integrations: integrationSettings,
        team: teamSettings
      };
      
      localStorage.setItem('companySettings', JSON.stringify(allSettings));
      updateProfile({ name: generalSettings.companyName, email: generalSettings.companyEmail });
      
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async () => {
    if (newPassword !== confirmPassword) {
      setShowError(true);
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

  const generateApiKey = () => {
    const key = 'pk_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    setIntegrationSettings({ ...integrationSettings, apiKey: key });
  };

  const addTeamMember = () => {
    if (newTeamMember.email) {
      setTeamSettings({
        ...teamSettings,
        teamMembers: [...teamSettings.teamMembers, { ...newTeamMember, id: Date.now(), status: 'pending' }]
      });
      setNewTeamMember({ email: '', role: 'recruiter' });
    }
  };

  const removeTeamMember = (id) => {
    setTeamSettings({
      ...teamSettings,
      teamMembers: teamSettings.teamMembers.filter(member => member.id !== id)
    });
  };

  return (
    <DashboardLayout>
      <div className="settings-page">
        <div className="settings-header">
          <h1>Company Settings</h1>
          <p>Manage your company preferences, security, and integrations</p>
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
              className={`sidebar-item ${activeTab === 'general' ? 'active' : ''}`}
              onClick={() => setActiveTab('general')}
            >
              <span className="icon">⚙️</span>
              <span>General</span>
            </button>
            <button 
              className={`sidebar-item ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              <span className="icon">🔔</span>
              <span>Notifications</span>
            </button>
            <button 
              className={`sidebar-item ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <span className="icon">🔒</span>
              <span>Privacy & Security</span>
            </button>
            <button 
              className={`sidebar-item ${activeTab === 'billing' ? 'active' : ''}`}
              onClick={() => setActiveTab('billing')}
            >
              <span className="icon">💰</span>
              <span>Billing & Subscription</span>
            </button>
            <button 
              className={`sidebar-item ${activeTab === 'integrations' ? 'active' : ''}`}
              onClick={() => setActiveTab('integrations')}
            >
              <span className="icon">🔌</span>
              <span>Integrations</span>
            </button>
            <button 
              className={`sidebar-item ${activeTab === 'team' ? 'active' : ''}`}
              onClick={() => setActiveTab('team')}
            >
              <span className="icon">👥</span>
              <span>Team & Access</span>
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
            {/* General Settings */}
            {activeTab === 'general' && (
              <div className="settings-section">
                <h2>General Settings</h2>
                <div className="form-group">
                  <label>Company Name</label>
                  <input
                    type="text"
                    value={generalSettings.companyName}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, companyName: e.target.value })}
                    placeholder="Enter company name"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Company Email</label>
                    <input
                      type="email"
                      value={generalSettings.companyEmail}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, companyEmail: e.target.value })}
                      placeholder="company@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label>Company Phone</label>
                    <input
                      type="tel"
                      value={generalSettings.companyPhone}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, companyPhone: e.target.value })}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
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

                <div className="form-row">
                  <div className="form-group">
                    <label>Language</label>
                    <select
                      value={generalSettings.language}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, language: e.target.value })}
                    >
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="ja">Japanese</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Currency</label>
                    <select
                      value={generalSettings.currency}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, currency: e.target.value })}
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="JPY">JPY (¥)</option>
                      <option value="CAD">CAD ($)</option>
                    </select>
                  </div>
                </div>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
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
                    Enable email notifications
                  </label>
                </div>

                <div className="notification-group">
                  <h3>Push Notifications</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.pushNotifications}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, pushNotifications: e.target.checked })}
                    />
                    Enable push notifications
                  </label>
                </div>

                <div className="notification-group">
                  <h3>Alert Preferences</h3>
                  
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.newApplicationAlert}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, newApplicationAlert: e.target.checked })}
                    />
                    New job application received
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.interviewScheduleAlert}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, interviewScheduleAlert: e.target.checked })}
                    />
                    Interview schedule updates
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.messageAlert}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, messageAlert: e.target.checked })}
                    />
                    New messages from candidates
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.jobPostingUpdates}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, jobPostingUpdates: e.target.checked })}
                    />
                    Job posting performance updates
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.applicationStatusChange}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, applicationStatusChange: e.target.checked })}
                    />
                    Application status changes
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.candidateResponseAlert}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, candidateResponseAlert: e.target.checked })}
                    />
                    Candidate response alerts
                  </label>
                </div>

                <div className="notification-group">
                  <h3>Digest & Marketing</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.weeklyDigest}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, weeklyDigest: e.target.checked })}
                    />
                    Send weekly digest of platform activity
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.marketingEmails}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, marketingEmails: e.target.checked })}
                    />
                    Receive marketing and product updates
                  </label>
                </div>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Preferences'}
                  </button>
                </div>
              </div>
            )}

            {/* Privacy & Security */}
            {activeTab === 'security' && (
              <div className="settings-section">
                <h2>Privacy & Security</h2>

                <div className="form-group">
                  <label>Profile Visibility</label>
                  <select
                    value={privacySettings.profileVisibility}
                    onChange={(e) => setPrivacySettings({ ...privacySettings, profileVisibility: e.target.value })}
                  >
                    <option value="public">Public - Visible to everyone</option>
                    <option value="registered">Registered Users Only</option>
                    <option value="private">Private - Only team members</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Contact Information Visibility</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={privacySettings.showEmailOnProfile}
                      onChange={(e) => setPrivacySettings({ ...privacySettings, showEmailOnProfile: e.target.checked })}
                    />
                    Show email on company profile
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={privacySettings.showPhoneOnProfile}
                      onChange={(e) => setPrivacySettings({ ...privacySettings, showPhoneOnProfile: e.target.checked })}
                    />
                    Show phone number on company profile
                  </label>
                </div>

                <div className="form-group">
                  <label>Security Settings</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={privacySettings.twoFactorAuth}
                      onChange={(e) => setPrivacySettings({ ...privacySettings, twoFactorAuth: e.target.checked })}
                    />
                    Enable Two-Factor Authentication (2FA)
                  </label>

                  <div className="form-group">
                    <label>Session Timeout (minutes)</label>
                    <select
                      value={privacySettings.sessionTimeout}
                      onChange={(e) => setPrivacySettings({ ...privacySettings, sessionTimeout: e.target.value })}
                    >
                      <option value="15">15 minutes</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="120">2 hours</option>
                      <option value="480">8 hours</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>IP Whitelisting</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={privacySettings.ipWhitelisting}
                      onChange={(e) => setPrivacySettings({ ...privacySettings, ipWhitelisting: e.target.checked })}
                    />
                    Restrict access to specific IP addresses
                  </label>

                  {privacySettings.ipWhitelisting && (
                    <div className="ip-whitelist">
                      <textarea
                        placeholder="Enter IP addresses (one per line)"
                        rows="3"
                        value={privacySettings.ipAddresses.join('\n')}
                        onChange={(e) => setPrivacySettings({ ...privacySettings, ipAddresses: e.target.value.split('\n') })}
                      />
                      <small>Add one IP address per line</small>
                    </div>
                  )}
                </div>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Security Settings'}
                  </button>
                </div>
              </div>
            )}

            {/* Billing & Subscription */}
            {activeTab === 'billing' && (
              <div className="settings-section">
                <h2>Billing & Subscription</h2>

                <div className="current-plan">
                  <h3>Current Plan: {billingSettings.plan.toUpperCase()}</h3>
                  <div className="plan-features">
                    <span>✓ Unlimited job postings</span>
                    <span>✓ Advanced analytics</span>
                    <span>✓ Priority support</span>
                    <span>✓ API access</span>
                  </div>
                  <button className="btn-change-plan">Change Plan</button>
                </div>

                <div className="form-group">
                  <label>Billing Email</label>
                  <input
                    type="email"
                    value={billingSettings.billingEmail}
                    onChange={(e) => setBillingSettings({ ...billingSettings, billingEmail: e.target.value })}
                    placeholder="billing@company.com"
                  />
                </div>

                <div className="form-group">
                  <label>Billing Address</label>
                  <input
                    type="text"
                    value={billingSettings.billingAddress}
                    onChange={(e) => setBillingSettings({ ...billingSettings, billingAddress: e.target.value })}
                    placeholder="Street address"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      value={billingSettings.city}
                      onChange={(e) => setBillingSettings({ ...billingSettings, city: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>State/Province</label>
                    <input
                      type="text"
                      value={billingSettings.state}
                      onChange={(e) => setBillingSettings({ ...billingSettings, state: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>ZIP Code</label>
                    <input
                      type="text"
                      value={billingSettings.zipCode}
                      onChange={(e) => setBillingSettings({ ...billingSettings, zipCode: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Country</label>
                    <select
                      value={billingSettings.country}
                      onChange={(e) => setBillingSettings({ ...billingSettings, country: e.target.value })}
                    >
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="AU">Australia</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Tax ID (VAT/GST)</label>
                    <input
                      type="text"
                      value={billingSettings.taxId}
                      onChange={(e) => setBillingSettings({ ...billingSettings, taxId: e.target.value })}
                      placeholder="Optional"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Payment Method</label>
                  <div className="payment-methods">
                    <label className="radio-label">
                      <input
                        type="radio"
                        value="credit_card"
                        checked={billingSettings.paymentMethod === 'credit_card'}
                        onChange={(e) => setBillingSettings({ ...billingSettings, paymentMethod: e.target.value })}
                      />
                      Credit Card (•••• {billingSettings.cardLast4})
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        value="paypal"
                        checked={billingSettings.paymentMethod === 'paypal'}
                        onChange={(e) => setBillingSettings({ ...billingSettings, paymentMethod: e.target.value })}
                      />
                      PayPal
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        value="bank_transfer"
                        checked={billingSettings.paymentMethod === 'bank_transfer'}
                        onChange={(e) => setBillingSettings({ ...billingSettings, paymentMethod: e.target.value })}
                      />
                      Bank Transfer
                    </label>
                  </div>
                </div>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={billingSettings.autoRenew}
                    onChange={(e) => setBillingSettings({ ...billingSettings, autoRenew: e.target.checked })}
                  />
                  Auto-renew subscription
                </label>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Update Billing'}
                  </button>
                </div>

                <div className="billing-history">
                  <h3>Billing History</h3>
                  <table className="billing-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Invoice</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Jan 1, 2024</td>
                        <td>Professional Plan - Monthly</td>
                        <td>$99.00</td>
                        <td><span className="status-paid">Paid</span></td>
                        <td><button className="btn-link">Download</button></td>
                      </tr>
                      <tr>
                        <td>Dec 1, 2023</td>
                        <td>Professional Plan - Monthly</td>
                        <td>$99.00</td>
                        <td><span className="status-paid">Paid</span></td>
                        <td><button className="btn-link">Download</button></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Integrations */}
            {activeTab === 'integrations' && (
              <div className="settings-section">
                <h2>API & Integrations</h2>

                <div className="integration-card">
                  <h3>API Access</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={integrationSettings.apiEnabled}
                      onChange={(e) => setIntegrationSettings({ ...integrationSettings, apiEnabled: e.target.checked })}
                    />
                    Enable API Access
                  </label>

                  {integrationSettings.apiEnabled && (
                    <div className="api-keys">
                      <label>API Key</label>
                      <div className="api-key-display">
                        <input
                          type={showApiKey ? 'text' : 'password'}
                          value={integrationSettings.apiKey || 'Click generate to create API key'}
                          readOnly
                        />
                        <button onClick={() => setShowApiKey(!showApiKey)}>
                          {showApiKey ? 'Hide' : 'Show'}
                        </button>
                        <button onClick={generateApiKey}>Generate New</button>
                      </div>
                      <small>Use this key to authenticate API requests</small>
                    </div>
                  )}
                </div>

                <div className="integration-card">
                  <h3>Webhooks</h3>
                  <div className="form-group">
                    <label>Webhook URL</label>
                    <input
                      type="url"
                      value={integrationSettings.webhookUrl}
                      onChange={(e) => setIntegrationSettings({ ...integrationSettings, webhookUrl: e.target.value })}
                      placeholder="https://your-server.com/webhook"
                    />
                    <small>Receive real-time events at this URL</small>
                  </div>
                </div>

                <div className="integration-card">
                  <h3>Slack Integration</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={integrationSettings.slackIntegration}
                      onChange={(e) => setIntegrationSettings({ ...integrationSettings, slackIntegration: e.target.checked })}
                    />
                    Connect to Slack
                  </label>

                  {integrationSettings.slackIntegration && (
                    <div className="form-group">
                      <label>Slack Webhook URL</label>
                      <input
                        type="url"
                        value={integrationSettings.slackWebhook}
                        onChange={(e) => setIntegrationSettings({ ...integrationSettings, slackWebhook: e.target.value })}
                        placeholder="https://hooks.slack.com/services/..."
                      />
                    </div>
                  )}
                </div>

                <div className="integration-card">
                  <h3>Zapier Integration</h3>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={integrationSettings.zapierIntegration}
                      onChange={(e) => setIntegrationSettings({ ...integrationSettings, zapierIntegration: e.target.checked })}
                    />
                    Connect to Zapier
                  </label>

                  {integrationSettings.zapierIntegration && (
                    <div className="form-group">
                      <label>Zapier Webhook URL</label>
                      <input
                        type="url"
                        value={integrationSettings.zapierWebhook}
                        onChange={(e) => setIntegrationSettings({ ...integrationSettings, zapierWebhook: e.target.value })}
                        placeholder="https://zapier.com/hooks/..."
                      />
                    </div>
                  )}
                </div>

                <div className="integration-card">
                  <h3>Calendar Integration</h3>
                  <div className="form-group">
                    <label>Calendar Provider</label>
                    <select
                      value={integrationSettings.calendarIntegration}
                      onChange={(e) => setIntegrationSettings({ ...integrationSettings, calendarIntegration: e.target.value })}
                    >
                      <option value="google">Google Calendar</option>
                      <option value="outlook">Microsoft Outlook</option>
                      <option value="ical">iCal</option>
                    </select>
                  </div>

                  {!integrationSettings.googleCalendarConnected && (
                    <button className="btn-connect">Connect Google Calendar</button>
                  )}
                </div>

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Integration Settings'}
                  </button>
                </div>
              </div>
            )}

            {/* Team & Access */}
            {activeTab === 'team' && (
              <div className="settings-section">
                <h2>Team Members & Access Control</h2>

                <div className="form-group">
                  <label>Team Access</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={teamSettings.allowTeamAccess}
                      onChange={(e) => setTeamSettings({ ...teamSettings, allowTeamAccess: e.target.checked })}
                    />
                    Allow team members to access company account
                  </label>
                </div>

                {teamSettings.allowTeamAccess && (
                  <>
                    <div className="form-group">
                      <label>Maximum Team Members</label>
                      <select
                        value={teamSettings.maxTeamMembers}
                        onChange={(e) => setTeamSettings({ ...teamSettings, maxTeamMembers: parseInt(e.target.value) })}
                      >
                        <option value="5">5 members</option>
                        <option value="10">10 members</option>
                        <option value="20">20 members</option>
                        <option value="50">50 members</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Default Role for New Members</label>
                      <select
                        value={teamSettings.defaultRole}
                        onChange={(e) => setTeamSettings({ ...teamSettings, defaultRole: e.target.value })}
                      >
                        <option value="viewer">Viewer - Can only view</option>
                        <option value="recruiter">Recruiter - Can post jobs and view applicants</option>
                        <option value="admin">Admin - Full access</option>
                      </select>
                    </div>

                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={teamSettings.requireApproval}
                        onChange={(e) => setTeamSettings({ ...teamSettings, requireApproval: e.target.checked })}
                      />
                        Require admin approval for new team members
                    </label>

                    <div className="team-members-list">
                      <h3>Team Members ({teamSettings.teamMembers.length}/{teamSettings.maxTeamMembers})</h3>
                      <table className="team-table">
                        <thead>
                          <tr>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {teamSettings.teamMembers.map(member => (
                            <tr key={member.id}>
                              <td>{member.email}</td>
                              <td>
                                <select
                                  value={member.role}
                                  onChange={(e) => {
                                    const updatedMembers = teamSettings.teamMembers.map(m =>
                                      m.id === member.id ? { ...m, role: e.target.value } : m
                                    );
                                    setTeamSettings({ ...teamSettings, teamMembers: updatedMembers });
                                  }}
                                >
                                  <option value="viewer">Viewer</option>
                                  <option value="recruiter">Recruiter</option>
                                  <option value="admin">Admin</option>
                                </select>
                              </td>
                              <td>
                                <span className={`status-${member.status}`}>
                                  {member.status}
                                </span>
                              </td>
                              <td>
                                <button onClick={() => removeTeamMember(member.id)} className="btn-remove">
                                  Remove
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="add-team-member">
                      <h4>Add New Team Member</h4>
                      <div className="form-row">
                        <div className="form-group">
                          <input
                            type="email"
                            placeholder="Email address"
                            value={newTeamMember.email}
                            onChange={(e) => setNewTeamMember({ ...newTeamMember, email: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <select
                            value={newTeamMember.role}
                            onChange={(e) => setNewTeamMember({ ...newTeamMember, role: e.target.value })}
                          >
                            <option value="viewer">Viewer</option>
                            <option value="recruiter">Recruiter</option>
                            <option value="admin">Admin</option>
                          </select>
                        </div>
                        <button onClick={addTeamMember} className="btn-add">Add Member</button>
                      </div>
                    </div>
                  </>
                )}

                <div className="form-actions">
                  <button className="btn-save" onClick={saveSettings} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Team Settings'}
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
        .settings-page {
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
          width: 250px;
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

        .form-group small {
          display: block;
          margin-top: 5px;
          color: #666;
          font-size: 12px;
        }

        .checkbox-label,
        .radio-label {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
          cursor: pointer;
        }

        .checkbox-label input,
        .radio-label input {
          width: auto;
        }

        .notification-group {
          margin-bottom: 25px;
          padding-bottom: 20px;
          border-bottom: 1px solid #f0f0f0;
        }

        .current-plan {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 20px;
          border-radius: 10px;
          margin-bottom: 25px;
        }

        .current-plan h3 {
          color: white;
          margin-top: 0;
        }

        .plan-features {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          margin: 15px 0;
        }

        .plan-features span {
          background: rgba(255,255,255,0.2);
          padding: 5px 10px;
          border-radius: 5px;
          font-size: 13px;
        }

        .btn-change-plan {
          background: white;
          color: #667eea;
          border: none;
          padding: 8px 20px;
          border-radius: 5px;
          cursor: pointer;
        }

        .payment-methods {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .billing-history {
          margin-top: 30px;
        }

        .billing-table,
        .team-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 15px;
        }

        .billing-table th,
        .billing-table td,
        .team-table th,
        .team-table td {
          padding: 10px;
          text-align: left;
          border-bottom: 1px solid #f0f0f0;
        }

        .status-paid {
          color: #4CAF50;
          font-weight: 500;
        }

        .status-pending {
          color: #FF9800;
          font-weight: 500;
        }

        .status-active,
        .status-paid {
          color: #4CAF50;
        }

        .status-pending {
          color: #FF9800;
        }

        .btn-link {
          background: none;
          border: none;
          color: #2196F3;
          cursor: pointer;
        }

        .integration-card {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
        }

        .api-key-display {
          display: flex;
          gap: 10px;
          margin-top: 10px;
        }

        .api-key-display input {
          flex: 1;
          font-family: monospace;
        }

        .api-key-display button {
          padding: 8px 15px;
          background: #2196F3;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }

        .team-members-list {
          margin: 20px 0;
        }

        .add-team-member {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 8px;
          margin-top: 20px;
        }

        .btn-remove {
          background: #f44336;
          color: white;
          border: none;
          padding: 5px 10px;
          border-radius: 4px;
          cursor: pointer;
        }

        .btn-add {
          background: #4CAF50;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 5px;
          cursor: pointer;
        }

        .btn-connect {
          background: #4285f4;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 5px;
          cursor: pointer;
          margin-top: 10px;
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
        }
      `}</style>
    </DashboardLayout>
  );
};

export default Settings;