// context/JobContext.js
import React, { createContext, useState, useContext } from 'react';

const JobContext = createContext();

// Export both names for compatibility
export const useJob = () => useContext(JobContext);
export const useJobs = () => useContext(JobContext); // Add this alias

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [filters, setFilters] = useState({
    keyword: '',
    location: '',
    category: '',
    salary: '',
    experience: '',
    jobType: ''
  });

  // Mock data - 50+ jobs
  const mockJobs = [
    { id: 1, title: "Senior React Developer", company: "TechCorp", location: "New York", salary: "120k-150k", type: "Full-time", experience: "5+ years", category: "Software Development", posted: "2024-01-15", description: "Looking for experienced React developer...", requirements: ["React", "Redux", "Node.js"], benefits: ["Health insurance", "401k"] },
    { id: 2, title: "Frontend Developer", company: "WebSolutions", location: "San Francisco", salary: "100k-130k", type: "Full-time", experience: "3+ years", category: "Frontend", posted: "2024-01-14", description: "Join our frontend team...", requirements: ["JavaScript", "React", "CSS"], benefits: ["Remote work", "Flexible hours"] },
    { id: 3, title: "Backend Engineer", company: "DataFlow", location: "Austin", salary: "130k-160k", type: "Full-time", experience: "4+ years", category: "Backend", posted: "2024-01-13", description: "Building scalable backend systems...", requirements: ["Python", "Django", "PostgreSQL"], benefits: ["Stock options", "Learning budget"] },
    { id: 4, title: "Full Stack Developer", company: "StartupHub", location: "Remote", salary: "110k-140k", type: "Remote", experience: "3+ years", category: "Full Stack", posted: "2024-01-12", description: "Full stack position...", requirements: ["React", "Node.js", "MongoDB"], benefits: ["Remote first", "Flexible schedule"] },
    { id: 5, title: "DevOps Engineer", company: "CloudTech", location: "Seattle", salary: "140k-170k", type: "Full-time", experience: "5+ years", category: "DevOps", posted: "2024-01-11", description: "Cloud infrastructure expert...", requirements: ["AWS", "Kubernetes", "Docker"], benefits: ["Premium healthcare", "Gym membership"] },
    // Adding more jobs to reach 50+
    ...Array(45).fill().map((_, i) => ({
      id: i + 6,
      title: `Job Title ${i + 6}`,
      company: `Company ${i + 6}`,
      location: ["New York", "San Francisco", "Austin", "Remote", "Chicago"][i % 5],
      salary: `${80 + (i % 50)}k-${100 + (i % 50)}k`,
      type: ["Full-time", "Part-time", "Contract", "Remote"][i % 4],
      experience: `${1 + (i % 8)}+ years`,
      category: ["Software", "Marketing", "Sales", "Design", "HR"][i % 5],
      posted: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
      description: "Great opportunity to join our team...",
      requirements: ["Skill 1", "Skill 2", "Skill 3"],
      benefits: ["Benefit 1", "Benefit 2"]
    }))
  ];

  const getJobs = (filters = {}) => {
    let filtered = [...mockJobs];
    
    if (filters.keyword) {
      filtered = filtered.filter(job => 
        job.title.toLowerCase().includes(filters.keyword.toLowerCase()) ||
        job.company.toLowerCase().includes(filters.keyword.toLowerCase())
      );
    }
    
    if (filters.location) {
      filtered = filtered.filter(job => job.location === filters.location);
    }
    
    if (filters.category) {
      filtered = filtered.filter(job => job.category === filters.category);
    }
    
    if (filters.salary) {
      filtered = filtered.filter(job => {
        const minSalary = parseInt(job.salary.split('-')[0]);
        const filterMin = parseInt(filters.salary);
        return minSalary >= filterMin;
      });
    }
    
    if (filters.jobType) {
      filtered = filtered.filter(job => job.type === filters.jobType);
    }
    
    setJobs(filtered);
    return filtered;
  };

  const getJobById = (id) => {
    return jobs.find(job => job.id === parseInt(id)) || mockJobs.find(job => job.id === parseInt(id));
  };

  const applyForJob = (jobId, applicationData) => {
    const newApplication = {
      id: Date.now(),
      jobId,
      ...applicationData,
      status: 'pending',
      appliedDate: new Date().toISOString()
    };
    setApplications([...applications, newApplication]);
    return newApplication;
  };

  const saveJob = (jobId) => {
    if (!savedJobs.includes(jobId)) {
      setSavedJobs([...savedJobs, jobId]);
    }
  };

  const unsaveJob = (jobId) => {
    setSavedJobs(savedJobs.filter(id => id !== jobId));
  };

  const isJobSaved = (jobId) => {
    return savedJobs.includes(jobId);
  };

  const updateApplicationStatus = (applicationId, status) => {
    setApplications(applications.map(app => 
      app.id === applicationId ? { ...app, status } : app
    ));
  };

  const scheduleInterview = async (applicantId, interviewDetails) => {
    console.log('Scheduling interview for applicant:', applicantId, interviewDetails);
    return { success: true, interviewDetails };
  };

  // Add methods for company dashboard
  const getCompanyJobs = () => {
    // In a real app, filter by company ID
    return mockJobs.slice(0, 10);
  };

  const getCompanyApplications = () => {
    return applications;
  };

  const updateJob = (jobId, jobData) => {
    console.log('Updating job:', jobId, jobData);
    return { success: true };
  };

  const deleteJob = (jobId) => {
    console.log('Deleting job:', jobId);
    return { success: true };
  };

  const postJob = (jobData) => {
    const newJob = {
      id: Date.now(),
      ...jobData,
      posted: new Date().toISOString().split('T')[0]
    };
    return newJob;
  };

  const value = {
    jobs,
    applications,
    savedJobs,
    filters,
    setFilters,
    getJobs,
    getJobById,
    applyForJob,
    saveJob,
    unsaveJob,
    isJobSaved,
    updateApplicationStatus,
    scheduleInterview,
    getCompanyJobs,
    getCompanyApplications,
    updateJob,
    deleteJob,
    postJob
  };

  return (
    <JobContext.Provider value={value}>
      {children}
    </JobContext.Provider>
  );
};