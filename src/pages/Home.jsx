import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { getJobs, jobs } = useJobs();
  const { isAuthenticated, user, isJobSeeker } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
 
  const [recentJobs, setRecentJobs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [jobsPerPage] = useState(5);
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalCompanies: 0,
    totalUsers: 0
  });

  useEffect(() => {
    const allJobs = getJobs();
   
    setRecentJobs(allJobs);
    
    const uniqueCompanies = [...new Set(allJobs.map(job => job.company))];
    setStats({
      totalJobs: allJobs.length,
      totalCompanies: uniqueCompanies.length,
      totalUsers: 1250
    });
  }, []);

  // Get current jobs for pagination
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = recentJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(recentJobs.length / jobsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/jobs', { state: { searchTerm, location: selectedLocation, category: selectedCategory } });
  };

  const handleQuickApply = (jobId) => {
    if (!isAuthenticated) {
      alert('Please login to apply for jobs');
      navigate('/login', { state: { from: `/jobs/${jobId}` } });
    } else if (!isJobSeeker) {
      alert('Only job seekers can apply for jobs');
    } else {
      navigate(`/jobs/${jobId}`);
    }
  };

  return (
    <>
      <div className="home-page">
        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-content">
            <h1>Find Your Dream Job Today</h1>
            <p>Thousands of jobs waiting for you. Join thousands of successful job seekers.</p>
            
            <form onSubmit={handleSearch} className="hero-search">
              <div className="search-input-group">
                <input
                  type="text"
                  placeholder="Job title, keywords, or company"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <select 
                  value={selectedLocation} 
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="search-select"
                >
                  <option value="">All Locations</option>
                  <option value="New York">New York</option>
                  <option value="San Francisco">San Francisco</option>
                  <option value="Austin">Austin</option>
                  <option value="Remote">Remote</option>
                  <option value="Chicago">Chicago</option>
                  <option value="Seattle">Seattle</option>
                </select>
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="search-select"
                >
                  <option value="">All Categories</option>
                  <option value="Software Development">Software Development</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="Design">Design</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                </select>
                <button type="submit" className="search-button">Search Jobs</button>
              </div>
            </form>

            <div className="popular-searches">
              <span>Popular: </span>
              {['React Developer', 'Data Scientist', 'Product Manager', 'UX Designer', 'DevOps Engineer'].map(term => (
                <button key={term} onClick={() => setSearchTerm(term)} className="popular-tag">
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stats-container">
            <div className="stat-item">
              <div className="stat-number">{stats.totalJobs}+</div>
              <div className="stat-label">Job Opportunities</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.totalCompanies}+</div>
              <div className="stat-label">Companies Hiring</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.totalUsers}+</div>
              <div className="stat-label">Active Job Seekers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">95%</div>
              <div className="stat-label">Satisfaction Rate</div>
            </div>
          </div>
        </div>

 

        {/* Recent Jobs with Pagination */}
        <div className="recent-jobs-section">
          <div className="container">
            <div className="section-header">
              <h2>Recently Posted Jobs</h2>
              <Link to="/jobs" className="view-all-link">Browse All →</Link>
            </div>
            <div className="recent-jobs-list">
              {currentJobs.map(job => (
                <div key={job.id} className="recent-job-item">
                  <div className="job-info">
                    <h4>{job.title}</h4>
                    <p className="company">{job.company}</p>
                    <div className="job-meta">
                      <span>{job.location}</span>
                      <span>{job.type}</span>
                      <span>Posted: {job.posted}</span>
                    </div>
                  </div>
                  <button onClick={() => handleQuickApply(job.id)} className="apply-small-btn">
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <button 
                  onClick={() => paginate(currentPage - 1)} 
                  disabled={currentPage === 1}
                  className="pagination-btn"
                >
                  Previous
                </button>
                
                <div className="pagination-numbers">
                  {[...Array(totalPages).keys()].map(number => (
                    <button
                      key={number + 1}
                      onClick={() => paginate(number + 1)}
                      className={`pagination-number ${currentPage === number + 1 ? 'active' : ''}`}
                    >
                      {number + 1}
                    </button>
                  ))}
                </div>
                
                <button 
                  onClick={() => paginate(currentPage + 1)} 
                  disabled={currentPage === totalPages}
                  className="pagination-btn"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Categories Section */}
        <div className="categories-section">
          <div className="container">
            <h2>Browse by Category</h2>
            <div className="categories-grid">
              {['Software Development', 'Marketing', 'Sales', 'Design', 'HR', 'Finance'].map(category => (
                <Link 
                  key={category} 
                  to="/jobs" 
                  state={{ category }}
                  className="category-card"
                >
                  <div className="category-icon">
                    {category === 'Software Development' && '💻'}
                    {category === 'Marketing' && '📢'}
                    {category === 'Sales' && '📈'}
                    {category === 'Design' && '🎨'}
                    {category === 'HR' && '👥'}
                    {category === 'Finance' && '💰'}
                  </div>
                  <h3>{category}</h3>
                  <p>{Math.floor(Math.random() * 100) + 20}+ jobs</p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Conditional Call to Action based on login status */}
        {!isAuthenticated ? (
          <div className="cta-section">
            <div className="container">
              <div className="cta-content">
                <h2>Ready to Start Your Job Search?</h2>
                <p>Create an account today and get access to thousands of job opportunities</p>
                <div className="cta-buttons">
                  <Link to="/register" className="cta-primary">Register Now</Link>
                  <Link to="/login" className="cta-secondary">Login</Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="cta-section welcome-back">
            <div className="container">
              <div className="cta-content">
                <h2>Welcome Back, {user?.name || 'Job Seeker'}! 👋</h2>
                <p>Continue your job search journey. Check your applications or explore new opportunities.</p>
                <div className="cta-buttons">
                  <Link to="/my-applications" className="cta-primary">View My Applications</Link>
                  <Link to="/jobs" className="cta-secondary">Browse More Jobs</Link>
                  {isJobSeeker && (
                    <Link to="/saved-jobs" className="cta-secondary">Saved Jobs</Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* How It Works */}
        <div className="how-it-works">
          <div className="container">
            <h2>How It Works</h2>
            <div className="steps-grid">
              <div className="step">
                <div className="step-number">1</div>
                <h3>Create Account</h3>
                <p>Sign up for free and create your profile</p>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <h3>Search Jobs</h3>
                <p>Browse thousands of job listings</p>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <h3>Apply Online</h3>
                <p>Submit applications with one click</p>
              </div>
              <div className="step">
                <div className="step-number">4</div>
                <h3>Get Hired</h3>
                <p>Receive interview calls and land your dream job</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1rem;
          margin-top: 2rem;
          padding: 1rem;
        }
        
        .pagination-btn {
          padding: 0.5rem 1rem;
          background-color: #4a90e2;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          transition: background-color 0.3s;
        }
        
        .pagination-btn:hover:not(:disabled) {
          background-color: #357abd;
        }
        
        .pagination-btn:disabled {
          background-color: #ccc;
          cursor: not-allowed;
        }
        
        .pagination-numbers {
          display: flex;
          gap: 0.5rem;
        }
        
        .pagination-number {
          padding: 0.5rem 0.75rem;
          background-color: #f0f0f0;
          border: 1px solid #ddd;
          border-radius: 5px;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .pagination-number:hover {
          background-color: #e0e0e0;
        }
        
        .pagination-number.active {
          background-color: #4a90e2;
          color: white;
          border-color: #4a90e2;
        }
        
        .welcome-back {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .welcome-back .cta-content {
          color: white;
        }
        
        .welcome-back .cta-secondary {
          background-color: rgba(255, 255, 255, 0.2);
          border-color: white;
          color: white;
        }
        
        .welcome-back .cta-secondary:hover {
          background-color: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </>
  );
};

export default Home;