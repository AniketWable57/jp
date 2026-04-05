import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import DashboardLayout from '../components/DashboardLayout';

const Applicants = () => {
  const { user } = useAuth();
  const { jobs, applications } = useJobs();
  const navigate = useNavigate();
  
  const [allApplicants, setAllApplicants] = useState([]);
  const [filteredApplicants, setFilteredApplicants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedJob, setSelectedJob] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadApplicants();
  }, [jobs, applications]);

  useEffect(() => {
    filterApplicants();
  }, [allApplicants, searchTerm, statusFilter, selectedJob]);

  const loadApplicants = () => {
    setLoading(true);
    
    // Get jobs posted by this company
    const companyJobs = jobs.filter(job => job.company === user?.name);
    
    // Mock applicants data
    const mockApplicants = [
      {
        id: 1,
        name: "John Smith",
        email: "john.smith@example.com",
        phone: "+1 (555) 123-4567",
        location: "New York, NY",
        position: "Senior React Developer",
        jobId: companyJobs[0]?.id || 1,
        jobTitle: companyJobs[0]?.title || "Senior React Developer",
        appliedDate: "2024-01-15",
        status: "pending",
        experience: "5 years",
        skills: ["React", "Node.js", "TypeScript"],
        avatar: "https://i.pravatar.cc/150?img=1",
        resume: "john_smith_resume.pdf"
      },
      {
        id: 2,
        name: "Sarah Johnson",
        email: "sarah.johnson@example.com",
        phone: "+1 (555) 234-5678",
        location: "San Francisco, CA",
        position: "Frontend Developer",
        jobId: companyJobs[0]?.id || 1,
        jobTitle: companyJobs[0]?.title || "Frontend Developer",
        appliedDate: "2024-01-14",
        status: "reviewing",
        experience: "3 years",
        skills: ["React", "Vue.js", "CSS"],
        avatar: "https://i.pravatar.cc/150?img=2",
        resume: "sarah_johnson_resume.pdf"
      },
      {
        id: 3,
        name: "Michael Chen",
        email: "michael.chen@example.com",
        phone: "+1 (555) 345-6789",
        location: "Austin, TX",
        position: "Backend Engineer",
        jobId: companyJobs[1]?.id || 2,
        jobTitle: companyJobs[1]?.title || "Backend Engineer",
        appliedDate: "2024-01-13",
        status: "interviewed",
        experience: "7 years",
        skills: ["Python", "Django", "PostgreSQL"],
        avatar: "https://i.pravatar.cc/150?img=3",
        resume: "michael_chen_resume.pdf"
      },
      {
        id: 4,
        name: "Emily Davis",
        email: "emily.davis@example.com",
        phone: "+1 (555) 456-7890",
        location: "Seattle, WA",
        position: "Full Stack Developer",
        jobId: companyJobs[1]?.id || 2,
        jobTitle: companyJobs[1]?.title || "Full Stack Developer",
        appliedDate: "2024-01-12",
        status: "accepted",
        experience: "4 years",
        skills: ["Angular", "Node.js", "MongoDB"],
        avatar: "https://i.pravatar.cc/150?img=4",
        resume: "emily_davis_resume.pdf"
      },
      {
        id: 5,
        name: "David Wilson",
        email: "david.wilson@example.com",
        phone: "+1 (555) 567-8901",
        location: "Chicago, IL",
        position: "DevOps Engineer",
        jobId: companyJobs[2]?.id || 3,
        jobTitle: companyJobs[2]?.title || "DevOps Engineer",
        appliedDate: "2024-01-11",
        status: "rejected",
        experience: "6 years",
        skills: ["AWS", "Docker", "Kubernetes"],
        avatar: "https://i.pravatar.cc/150?img=5",
        resume: "david_wilson_resume.pdf"
      },
      {
        id: 6,
        name: "Lisa Anderson",
        email: "lisa.anderson@example.com",
        phone: "+1 (555) 678-9012",
        location: "Boston, MA",
        position: "UI/UX Designer",
        jobId: companyJobs[2]?.id || 3,
        jobTitle: companyJobs[2]?.title || "UI/UX Designer",
        appliedDate: "2024-01-10",
        status: "pending",
        experience: "4 years",
        skills: ["Figma", "Adobe XD", "Sketch"],
        avatar: "https://i.pravatar.cc/150?img=6",
        resume: "lisa_anderson_resume.pdf"
      }
    ];
    
    setAllApplicants(mockApplicants);
    setFilteredApplicants(mockApplicants);
    setLoading(false);
  };

  const filterApplicants = () => {
    let filtered = [...allApplicants];
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(applicant =>
        applicant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        applicant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        applicant.position.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(applicant => applicant.status === statusFilter);
    }
    
    // Filter by job
    if (selectedJob !== 'all') {
      filtered = filtered.filter(applicant => applicant.jobId === parseInt(selectedJob));
    }
    
    setFilteredApplicants(filtered);
  };

  const updateStatus = (applicantId, newStatus) => {
    setAllApplicants(prev =>
      prev.map(applicant =>
        applicant.id === applicantId
          ? { ...applicant, status: newStatus }
          : applicant
      )
    );
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending': return 'status-badge pending';
      case 'reviewing': return 'status-badge reviewing';
      case 'interviewed': return 'status-badge interviewed';
      case 'accepted': return 'status-badge accepted';
      case 'rejected': return 'status-badge rejected';
      default: return 'status-badge';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'reviewing': return 'Under Review';
      case 'interviewed': return 'Interviewed';
      case 'accepted': return 'Accepted';
      case 'rejected': return 'Rejected';
      default: return status;
    }
  };

  const getStats = () => {
    return {
      total: allApplicants.length,
      pending: allApplicants.filter(a => a.status === 'pending').length,
      reviewing: allApplicants.filter(a => a.status === 'reviewing').length,
      interviewed: allApplicants.filter(a => a.status === 'interviewed').length,
      accepted: allApplicants.filter(a => a.status === 'accepted').length,
      rejected: allApplicants.filter(a => a.status === 'rejected').length
    };
  };

  const stats = getStats();
  const companyJobs = jobs.filter(job => job.company === user?.name);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading applicants...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="applicants-page">
        <div className="page-header">
          <h1>Job Applicants</h1>
          <p>Review and manage all applicants for your job postings</p>
        </div>

        {/* Stats Cards */}
        <div className="applicant-stats">
          <div className="stat-card">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Applicants</div>
          </div>
          <div className="stat-card pending-stat">
            <div className="stat-value">{stats.pending}</div>
            <div className="stat-label">Pending Review</div>
          </div>
          <div className="stat-card reviewing-stat">
            <div className="stat-value">{stats.reviewing}</div>
            <div className="stat-label">Under Review</div>
          </div>
          <div className="stat-card interviewed-stat">
            <div className="stat-value">{stats.interviewed}</div>
            <div className="stat-label">Interviewed</div>
          </div>
          <div className="stat-card accepted-stat">
            <div className="stat-value">{stats.accepted}</div>
            <div className="stat-label">Accepted</div>
          </div>
        </div>

        {/* Filters */}
        <div className="filters-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by name, email, or position..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-group">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="reviewing">Under Review</option>
              <option value="interviewed">Interviewed</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
            </select>
            
            <select
              value={selectedJob}
              onChange={(e) => setSelectedJob(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Jobs</option>
              {companyJobs.map(job => (
                <option key={job.id} value={job.id}>
                  {job.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Applicants Table */}
        <div className="applicants-table-container">
          {filteredApplicants.length === 0 ? (
            <div className="no-applicants">
              <div className="no-data-icon">📭</div>
              <h3>No applicants found</h3>
              <p>Try adjusting your filters or check back later for new applications</p>
            </div>
          ) : (
            <table className="applicants-table">
              <thead>
                <tr>
                  <th>Applicant</th>
                  <th>Position</th>
                  <th>Applied Date</th>
                  <th>Experience</th>
                  <th>Skills</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplicants.map(applicant => (
                  <tr key={applicant.id}>
                    <td className="applicant-info">
                      <img src={applicant.avatar} alt={applicant.name} className="applicant-avatar" />
                      <div>
                        <div className="applicant-name">{applicant.name}</div>
                        <div className="applicant-email">{applicant.email}</div>
                      </div>
                    </td>
                    <td>{applicant.jobTitle}</td>
                    <td>{new Date(applicant.appliedDate).toLocaleDateString()}</td>
                    <td>{applicant.experience}</td>
                    <td>
                      <div className="skills-list">
                        {applicant.skills.slice(0, 2).map((skill, idx) => (
                          <span key={idx} className="skill-tag">{skill}</span>
                        ))}
                        {applicant.skills.length > 2 && (
                          <span className="skill-tag">+{applicant.skills.length - 2}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={getStatusBadgeClass(applicant.status)}>
                        {getStatusText(applicant.status)}
                      </span>
                    </td>
                    <td className="actions">
                      <button
                        onClick={() => navigate(`/applicant/${applicant.id}`)}
                        className="btn-view"
                      >
                        View Details
                      </button>
                      <select
                        value={applicant.status}
                        onChange={(e) => updateStatus(applicant.id, e.target.value)}
                        className="status-update"
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewing">Under Review</option>
                        <option value="interviewed">Interviewed</option>
                        <option value="accepted">Accept</option>
                        <option value="rejected">Reject</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* CSS Styles */}
        <style jsx>{`
          .applicants-page {
            padding: 20px;
          }
          
          .page-header {
            margin-bottom: 30px;
          }
          
          .page-header h1 {
            margin: 0 0 10px 0;
            color: #333;
          }
          
          .page-header p {
            color: #666;
            margin: 0;
          }
          
          .applicant-stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
          }
          
          .stat-card {
            background: white;
            padding: 20px;
            border-radius: 10px;
            text-align: center;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            border-top: 3px solid #2196F3;
          }
          
          .stat-card.pending-stat { border-top-color: #FF9800; }
          .stat-card.reviewing-stat { border-top-color: #2196F3; }
          .stat-card.interviewed-stat { border-top-color: #9C27B0; }
          .stat-card.accepted-stat { border-top-color: #4CAF50; }
          
          .stat-value {
            font-size: 28px;
            font-weight: bold;
            color: #333;
          }
          
          .stat-label {
            color: #666;
            margin-top: 5px;
          }
          
          .filters-section {
            display: flex;
            gap: 20px;
            margin-bottom: 30px;
            flex-wrap: wrap;
          }
          
          .search-box {
            flex: 1;
            min-width: 200px;
          }
          
          .search-input {
            width: 100%;
            padding: 10px 15px;
            border: 1px solid #ddd;
            border-radius: 5px;
            font-size: 14px;
          }
          
          .filter-group {
            display: flex;
            gap: 10px;
          }
          
          .filter-select {
            padding: 10px 15px;
            border: 1px solid #ddd;
            border-radius: 5px;
            background: white;
            cursor: pointer;
          }
          
          .applicants-table-container {
            background: white;
            border-radius: 10px;
            overflow-x: auto;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          
          .applicants-table {
            width: 100%;
            border-collapse: collapse;
          }
          
          .applicants-table thead {
            background: #f5f5f5;
          }
          
          .applicants-table th,
          .applicants-table td {
            padding: 15px;
            text-align: left;
            border-bottom: 1px solid #eee;
          }
          
          .applicant-info {
            display: flex;
            align-items: center;
            gap: 12px;
          }
          
          .applicant-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            object-fit: cover;
          }
          
          .applicant-name {
            font-weight: 500;
            margin-bottom: 4px;
          }
          
          .applicant-email {
            font-size: 12px;
            color: #666;
          }
          
          .skills-list {
            display: flex;
            flex-wrap: wrap;
            gap: 5px;
          }
          
          .skill-tag {
            background: #e3f2fd;
            color: #1976d2;
            padding: 2px 8px;
            border-radius: 12px;
            font-size: 11px;
          }
          
          .status-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 500;
          }
          
          .status-badge.pending {
            background: #fff3e0;
            color: #ff9800;
          }
          
          .status-badge.reviewing {
            background: #e3f2fd;
            color: #2196f3;
          }
          
          .status-badge.interviewed {
            background: #f3e5f5;
            color: #9c27b0;
          }
          
          .status-badge.accepted {
            background: #e8f5e9;
            color: #4caf50;
          }
          
          .status-badge.rejected {
            background: #ffebee;
            color: #f44336;
          }
          
          .actions {
            display: flex;
            gap: 10px;
            align-items: center;
          }
          
          .btn-view {
            padding: 6px 12px;
            background: #2196F3;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
          }
          
          .btn-view:hover {
            background: #1976d2;
          }
          
          .status-update {
            padding: 6px 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
          }
          
          .no-applicants {
            text-align: center;
            padding: 60px 20px;
          }
          
          .no-data-icon {
            font-size: 64px;
            margin-bottom: 20px;
          }
          
          .loading-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 400px;
          }
          
          .spinner {
            width: 40px;
            height: 40px;
            border: 3px solid #f3f3f3;
            border-top: 3px solid #2196F3;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-bottom: 20px;
          }
          
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @media (max-width: 768px) {
            .filters-section {
              flex-direction: column;
            }
            
            .filter-group {
              flex-direction: column;
            }
            
            .applicants-table th,
            .applicants-table td {
              padding: 10px;
              font-size: 12px;
            }
            
            .actions {
              flex-direction: column;
            }
          }
        `}</style>
      </div>
    </DashboardLayout>
  );
};

export default Applicants;