import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { JobProvider } from './context/JobContext';
import PrivateRoute from './components/PrivateRoute';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import JobSeekerDashboard from './pages/JobSeekerDashboard';
import CompanyDashboard from './pages/CompanyDashboard';
import AdminDashboard from './pages/AdminDashboard';
import JobListings from './pages/JobListings';
import JobDetails from './pages/JobDetails';
import PostJob from './pages/PostJob';
import EditJob from './pages/EditJob';
import MyApplications from './pages/MyApplications';
import SavedJobs from './pages/SavedJobs';
import Profile from './pages/Profile';
import CompanyProfile from './pages/CompanyProfile';
import ApplicantsList from './pages/ApplicantsList';
import ApplicantDetails from './pages/ApplicantDetails';
import Messages from './pages/Messages';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import AdminSettings from './pages/AdminSettings';
import JobSeekerSettings from './pages/JobSeekerSettings';
import Reports from './pages/Reports';
import Categories from './pages/Categories';
import Locations from './pages/Locations';
import Skills from './pages/Skills';
import Companies from './pages/Companies';
import Users from './pages/Users';
import Analytics from './pages/Analytics';
import ResumeBuilder from './pages/ResumeBuilder';
import JobAlerts from './pages/JobAlerts';
import InterviewSchedule from './pages/InterviewSchedule';
import SalaryCalculator from './pages/SalaryCalculator';
import CareerAdvice from './pages/CareerAdvice';
import Applicants from './pages/Applicants';
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <JobProvider>
          <Routes>
            {/* Public routes without Layout */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Routes with Layout */}
            <Route path="/" element={<Layout><Home /></Layout>} />
            <Route path="/dashboard" element={<Layout><PrivateRoute><Dashboard /></PrivateRoute></Layout>} />
            <Route path="/job-seeker-dashboard" element={<Layout><PrivateRoute role="jobseeker"><JobSeekerDashboard /></PrivateRoute></Layout>} />
            <Route path="/company-dashboard" element={<Layout><PrivateRoute role="company"><CompanyDashboard /></PrivateRoute></Layout>} />
            <Route path="/admin-dashboard" element={<Layout><PrivateRoute role="admin"><AdminDashboard /></PrivateRoute></Layout>} />
            <Route path="/jobs" element={<Layout><PrivateRoute><JobListings /></PrivateRoute></Layout>} />
            <Route path="/jobs/:id" element={<Layout><PrivateRoute><JobDetails /></PrivateRoute></Layout>} />
            <Route path="/post-job" element={<Layout><PrivateRoute role="company"><PostJob /></PrivateRoute></Layout>} />
            <Route path="/edit-job/:id" element={<Layout><PrivateRoute role="company"><EditJob /></PrivateRoute></Layout>} />
            <Route path="/my-applications" element={<Layout><PrivateRoute role="jobseeker"><MyApplications /></PrivateRoute></Layout>} />
            <Route path="/saved-jobs" element={<Layout><PrivateRoute role="jobseeker"><SavedJobs /></PrivateRoute></Layout>} />
            <Route path="/profile" element={<Layout><PrivateRoute><Profile /></PrivateRoute></Layout>} />
            <Route path="/company-profile" element={<Layout><PrivateRoute role="company"><CompanyProfile /></PrivateRoute></Layout>} />
            <Route path="/applicants" element={<Layout><PrivateRoute role="company"><Applicants /></PrivateRoute></Layout>} />
            <Route path="/applicants/:jobId" element={<Layout><PrivateRoute role="company"><ApplicantsList /></PrivateRoute></Layout>} />
            <Route path="/applicant/:applicantId" element={<Layout><PrivateRoute role="company"><ApplicantDetails /></PrivateRoute></Layout>} />
            <Route path="/messages" element={<Layout><PrivateRoute><Messages /></PrivateRoute></Layout>} />
            <Route path="/notifications" element={<Layout><PrivateRoute><Notifications /></PrivateRoute></Layout>} />
            <Route path="/settings" element={<Layout><PrivateRoute><Settings /></PrivateRoute></Layout>} />
            <Route path="/admin-settings" element={<Layout><PrivateRoute role="admin"><AdminSettings /></PrivateRoute></Layout>} />
            <Route path="/jobseeker-settings" element={<Layout><PrivateRoute role="jobseeker"><JobSeekerSettings /></PrivateRoute></Layout>} />
            <Route path="/reports" element={<Layout><PrivateRoute role="admin"><Reports /></PrivateRoute></Layout>} />
            <Route path="/categories" element={<Layout><PrivateRoute role="admin"><Categories /></PrivateRoute></Layout>} />
            <Route path="/locations" element={<Layout><PrivateRoute role="admin"><Locations /></PrivateRoute></Layout>} />
            <Route path="/skills" element={<Layout><PrivateRoute role="admin"><Skills /></PrivateRoute></Layout>} />
            <Route path="/companies" element={<Layout><PrivateRoute role="admin"><Companies /></PrivateRoute></Layout>} />
            <Route path="/users" element={<Layout><PrivateRoute role="admin"><Users /></PrivateRoute></Layout>} />
            <Route path="/analytics" element={<Layout><PrivateRoute role="admin"><Analytics /></PrivateRoute></Layout>} />
            <Route path="/resume-builder" element={<Layout><PrivateRoute role="jobseeker"><ResumeBuilder /></PrivateRoute></Layout>} />
            <Route path="/job-alerts" element={<Layout><PrivateRoute role="jobseeker"><JobAlerts /></PrivateRoute></Layout>} />
            <Route path="/interview-schedule" element={<Layout><PrivateRoute><InterviewSchedule /></PrivateRoute></Layout>} />
            <Route path="/salary-calculator" element={<Layout><PrivateRoute><SalaryCalculator /></PrivateRoute></Layout>} />
            <Route path="/career-advice" element={<Layout><PrivateRoute><CareerAdvice /></PrivateRoute></Layout>} />
          </Routes>
        </JobProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;