import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Remove getJobs since it's not used
import DashboardLayout from '../components/DashboardLayout';

const PostJob = () => {
  const navigate = useNavigate();
  // Remove unused getJobs
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    type: 'Full-time',
    experience: '',
    category: '',
    description: '',
    requirements: '',
    benefits: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would be an API call
    alert('Job posted successfully!');
    navigate('/company-dashboard');
  };

  return (
    <DashboardLayout>
      <div className="post-job-page">
        <h1>Post a New Job</h1>
        <form onSubmit={handleSubmit} className="job-form">
          <div className="form-group">
            <label>Job Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Company Name</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Salary Range</label>
              <input
                type="text"
                name="salary"
                placeholder="e.g., 80k-100k"
                value={formData.salary}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Job Type</label>
              <select name="type" value={formData.type} onChange={handleChange}>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Remote</option>
              </select>
            </div>
            <div className="form-group">
              <label>Experience Required</label>
              <input
                type="text"
                name="experience"
                placeholder="e.g., 3+ years"
                value={formData.experience}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Job Description</label>
            <textarea
              name="description"
              rows="6"
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <div className="form-group">
            <label>Requirements (comma separated)</label>
            <textarea
              name="requirements"
              rows="3"
              placeholder="React, Node.js, MongoDB"
              value={formData.requirements}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <div className="form-group">
            <label>Benefits (comma separated)</label>
            <textarea
              name="benefits"
              rows="3"
              placeholder="Health insurance, 401k, Remote work"
              value={formData.benefits}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => navigate('/company-dashboard')}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Post Job
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default PostJob;