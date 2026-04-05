import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import DashboardLayout from '../components/DashboardLayout';

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getJobById } = useJobs();
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    type: '',
    experience: '',
    category: '',
    description: '',
    requirements: '',
    benefits: ''
  });

  useEffect(() => {
    const job = getJobById(id);
    if (job) {
      setFormData({
        ...job,
        requirements: job.requirements.join(', '),
        benefits: job.benefits.join(', ')
      });
    }
  }, [id, getJobById]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Job updated successfully!');
    navigate('/company-dashboard');
  };

  return (
    <DashboardLayout>
      <div className="post-job-page">
        <h1>Edit Job</h1>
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
              Update Job
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default EditJob;