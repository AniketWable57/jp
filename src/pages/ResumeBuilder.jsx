import React, { useState, useRef } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const ResumeBuilder = () => {
  const [activeTab, setActiveTab] = useState('edit');
  const [resumeData, setResumeData] = useState({
    personal: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      location: 'New York, NY',
      linkedin: 'linkedin.com/in/johndoe',
      github: 'github.com/johndoe',
      portfolio: 'johndoe.dev',
      title: 'Senior Full Stack Developer',
      summary: 'Results-driven Full Stack Developer with 7+ years of experience building scalable web applications. Expert in React, Node.js, and cloud technologies. Passionate about creating elegant solutions to complex problems.'
    },
    experience: [
      {
        id: 1,
        company: 'Tech Corp',
        position: 'Senior Full Stack Developer',
        location: 'New York, NY',
        startDate: '2021-01',
        endDate: 'Present',
        current: true,
        description: 'Lead development of microservices architecture serving 1M+ users\nImplemented CI/CD pipeline reducing deployment time by 40%\nMentored 5 junior developers and conducted code reviews'
      },
      {
        id: 2,
        company: 'Web Solutions Inc',
        position: 'Frontend Developer',
        location: 'San Francisco, CA',
        startDate: '2018-06',
        endDate: '2020-12',
        current: false,
        description: 'Developed responsive React components with 99% test coverage\nOptimized web performance achieving 95+ Lighthouse scores\nCollaborated with design team to implement pixel-perfect designs'
      }
    ],
    education: [
      {
        id: 1,
        institution: 'Stanford University',
        degree: 'Master of Science',
        field: 'Computer Science',
        location: 'Stanford, CA',
        startDate: '2016-09',
        endDate: '2018-06',
        current: false,
        description: 'GPA: 3.9/4.0\nResearch focus on Machine Learning\nTeaching Assistant for Web Development course'
      },
      {
        id: 2,
        institution: 'University of California',
        degree: 'Bachelor of Science',
        field: 'Software Engineering',
        location: 'Berkeley, CA',
        startDate: '2012-09',
        endDate: '2016-06',
        current: false,
        description: 'Graduated with Honors\nDean\'s List for 6 semesters\nLed the university coding club'
      }
    ],
    skills: {
      technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Java', 'AWS', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'Git'],
      soft: ['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration', 'Project Management', 'Critical Thinking'],
      languages: [
        { name: 'English', proficiency: 'Native' },
        { name: 'Spanish', proficiency: 'Professional Working' }
      ]
    },
    projects: [
      {
        id: 1,
        name: 'E-Commerce Platform',
        technologies: 'React, Node.js, MongoDB, Stripe',
        description: 'Built a full-stack e-commerce platform with 10k+ monthly users\nImplemented payment integration and real-time inventory management\nReduced cart abandonment by 25% through UX improvements',
        link: 'https://github.com/johndoe/ecommerce'
      },
      {
        id: 2,
        name: 'Task Management App',
        technologies: 'Vue.js, Express, PostgreSQL, Socket.io',
        description: 'Developed real-time task management application with team collaboration features\nImplemented drag-and-drop interface and automated notifications\nUsed by 500+ active users in beta',
        link: 'https://github.com/johndoe/taskapp'
      }
    ],
    certifications: [
      {
        id: 1,
        name: 'AWS Solutions Architect',
        issuer: 'Amazon Web Services',
        date: '2023',
        credentialId: 'AWS-12345'
      },
      {
        id: 2,
        name: 'Google Cloud Professional Developer',
        issuer: 'Google',
        date: '2022',
        credentialId: 'GCP-67890'
      }
    ],
    templates: {
      selected: 'modern',
      color: '#2196F3'
    }
  });

  const [editingItem, setEditingItem] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [tempItem, setTempItem] = useState({});
  const resumeRef = useRef(null);

  const templates = {
    modern: {
      name: 'Modern',
      preview: 'Clean and professional with accent colors'
    },
    classic: {
      name: 'Classic',
      preview: 'Traditional layout perfect for corporate roles'
    },
    creative: {
      name: 'Creative',
      preview: 'Bold design for creative industries'
    }
  };

  const handlePersonalChange = (field, value) => {
    setResumeData({
      ...resumeData,
      personal: { ...resumeData.personal, [field]: value }
    });
  };

  const addItem = (type) => {
    setModalType(type);
    setTempItem({
      id: Date.now(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    });
    setShowAddModal(true);
  };

  const editItem = (type, item) => {
    setModalType(type);
    setTempItem({ ...item });
    setEditingItem(item.id);
    setShowAddModal(true);
  };

  const saveItem = () => {
    if (modalType === 'experience') {
      if (editingItem) {
        setResumeData({
          ...resumeData,
          experience: resumeData.experience.map(exp =>
            exp.id === editingItem ? tempItem : exp
          )
        });
      } else {
        setResumeData({
          ...resumeData,
          experience: [...resumeData.experience, tempItem]
        });
      }
    } else if (modalType === 'education') {
      if (editingItem) {
        setResumeData({
          ...resumeData,
          education: resumeData.education.map(edu =>
            edu.id === editingItem ? tempItem : edu
          )
        });
      } else {
        setResumeData({
          ...resumeData,
          education: [...resumeData.education, tempItem]
        });
      }
    } else if (modalType === 'project') {
      if (editingItem) {
        setResumeData({
          ...resumeData,
          projects: resumeData.projects.map(proj =>
            proj.id === editingItem ? tempItem : proj
          )
        });
      } else {
        setResumeData({
          ...resumeData,
          projects: [...resumeData.projects, tempItem]
        });
      }
    } else if (modalType === 'certification') {
      if (editingItem) {
        setResumeData({
          ...resumeData,
          certifications: resumeData.certifications.map(cert =>
            cert.id === editingItem ? tempItem : cert
          )
        });
      } else {
        setResumeData({
          ...resumeData,
          certifications: [...resumeData.certifications, tempItem]
        });
      }
    }
    setShowAddModal(false);
    setEditingItem(null);
  };

  const deleteItem = (type, id) => {
    if (type === 'experience') {
      setResumeData({
        ...resumeData,
        experience: resumeData.experience.filter(exp => exp.id !== id)
      });
    } else if (type === 'education') {
      setResumeData({
        ...resumeData,
        education: resumeData.education.filter(edu => edu.id !== id)
      });
    } else if (type === 'project') {
      setResumeData({
        ...resumeData,
        projects: resumeData.projects.filter(proj => proj.id !== id)
      });
    } else if (type === 'certification') {
      setResumeData({
        ...resumeData,
        certifications: resumeData.certifications.filter(cert => cert.id !== id)
      });
    }
  };

  const addSkill = (category, skill) => {
    if (skill.trim()) {
      setResumeData({
        ...resumeData,
        skills: {
          ...resumeData.skills,
          [category]: [...resumeData.skills[category], skill.trim()]
        }
      });
    }
  };

  const removeSkill = (category, index) => {
    setResumeData({
      ...resumeData,
      skills: {
        ...resumeData.skills,
        [category]: resumeData.skills[category].filter((_, i) => i !== index)
      }
    });
  };

  const downloadPDF = async () => {
    const resumeElement = resumeRef.current;
    if (!resumeElement) return;

    try {
      const canvas = await html2canvas(resumeElement, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
        useCORS: true
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        unit: 'px',
        format: 'a4',
        orientation: 'portrait'
      });
      
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save(`${resumeData.personal.firstName}_${resumeData.personal.lastName}_Resume.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const [year, month] = dateString.split('-');
    return new Date(year, month - 1).toLocaleString('default', { month: 'short', year: 'numeric' });
  };

  return (
    <DashboardLayout>
      <div className="resume-builder">
        <div className="builder-header">
          <h1>Resume Builder</h1>
          <div className="header-actions">
            <button className="btn-preview" onClick={() => setActiveTab('preview')}>
              👁️ Preview
            </button>
            <button className="btn-download" onClick={downloadPDF}>
              📥 Download PDF
            </button>
          </div>
        </div>

        <div className="builder-tabs">
          <button className={`tab ${activeTab === 'edit' ? 'active' : ''}`} onClick={() => setActiveTab('edit')}>
            ✏️ Edit Resume
          </button>
          <button className={`tab ${activeTab === 'preview' ? 'active' : ''}`} onClick={() => setActiveTab('preview')}>
            📄 Preview
          </button>
          <button className={`tab ${activeTab === 'templates' ? 'active' : ''}`} onClick={() => setActiveTab('templates')}>
            🎨 Templates
          </button>
        </div>

        <div className="builder-content">
          {/* Edit Tab */}
          {activeTab === 'edit' && (
            <div className="edit-section">
              {/* Personal Information */}
              <div className="form-card">
                <h2>Personal Information</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>First Name</label>
                    <input
                      type="text"
                      value={resumeData.personal.firstName}
                      onChange={(e) => handlePersonalChange('firstName', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input
                      type="text"
                      value={resumeData.personal.lastName}
                      onChange={(e) => handlePersonalChange('lastName', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Professional Title</label>
                    <input
                      type="text"
                      value={resumeData.personal.title}
                      onChange={(e) => handlePersonalChange('title', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={resumeData.personal.email}
                      onChange={(e) => handlePersonalChange('email', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      value={resumeData.personal.phone}
                      onChange={(e) => handlePersonalChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      value={resumeData.personal.location}
                      onChange={(e) => handlePersonalChange('location', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>LinkedIn</label>
                    <input
                      type="text"
                      value={resumeData.personal.linkedin}
                      onChange={(e) => handlePersonalChange('linkedin', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>GitHub</label>
                    <input
                      type="text"
                      value={resumeData.personal.github}
                      onChange={(e) => handlePersonalChange('github', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Portfolio</label>
                    <input
                      type="text"
                      value={resumeData.personal.portfolio}
                      onChange={(e) => handlePersonalChange('portfolio', e.target.value)}
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Professional Summary</label>
                    <textarea
                      rows="4"
                      value={resumeData.personal.summary}
                      onChange={(e) => handlePersonalChange('summary', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Work Experience */}
              <div className="form-card">
                <div className="card-header">
                  <h2>Work Experience</h2>
                  <button className="btn-add" onClick={() => addItem('experience')}>
                    + Add Experience
                  </button>
                </div>
                {resumeData.experience.map(exp => (
                  <div key={exp.id} className="item-card">
                    <div className="item-header">
                      <h3>{exp.position} at {exp.company}</h3>
                      <div className="item-actions">
                        <button onClick={() => editItem('experience', exp)}>✏️</button>
                        <button onClick={() => deleteItem('experience', exp.id)}>🗑️</button>
                      </div>
                    </div>
                    <p className="item-date">
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </p>
                    <p className="item-description">{exp.description}</p>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div className="form-card">
                <div className="card-header">
                  <h2>Education</h2>
                  <button className="btn-add" onClick={() => addItem('education')}>
                    + Add Education
                  </button>
                </div>
                {resumeData.education.map(edu => (
                  <div key={edu.id} className="item-card">
                    <div className="item-header">
                      <h3>{edu.degree} in {edu.field}</h3>
                      <div className="item-actions">
                        <button onClick={() => editItem('education', edu)}>✏️</button>
                        <button onClick={() => deleteItem('education', edu.id)}>🗑️</button>
                      </div>
                    </div>
                    <p className="item-date">{edu.institution} | {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}</p>
                    <p className="item-description">{edu.description}</p>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div className="form-card">
                <h2>Skills</h2>
                <div className="skills-section">
                  <div className="skills-group">
                    <label>Technical Skills</label>
                    <div className="skills-tags">
                      {resumeData.skills.technical.map((skill, index) => (
                        <span key={index} className="skill-tag">
                          {skill}
                          <button onClick={() => removeSkill('technical', index)}>×</button>
                        </span>
                      ))}
                    </div>
                    <div className="add-skill">
                      <input
                        type="text"
                        placeholder="Add technical skill"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addSkill('technical', e.target.value);
                            e.target.value = '';
                          }
                        }}
                      />
                    </div>
                  </div>

                  <div className="skills-group">
                    <label>Soft Skills</label>
                    <div className="skills-tags">
                      {resumeData.skills.soft.map((skill, index) => (
                        <span key={index} className="skill-tag">
                          {skill}
                          <button onClick={() => removeSkill('soft', index)}>×</button>
                        </span>
                      ))}
                    </div>
                    <div className="add-skill">
                      <input
                        type="text"
                        placeholder="Add soft skill"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addSkill('soft', e.target.value);
                            e.target.value = '';
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Projects */}
              <div className="form-card">
                <div className="card-header">
                  <h2>Projects</h2>
                  <button className="btn-add" onClick={() => addItem('project')}>
                    + Add Project
                  </button>
                </div>
                {resumeData.projects.map(project => (
                  <div key={project.id} className="item-card">
                    <div className="item-header">
                      <h3>{project.name}</h3>
                      <div className="item-actions">
                        <button onClick={() => editItem('project', project)}>✏️</button>
                        <button onClick={() => deleteItem('project', project.id)}>🗑️</button>
                      </div>
                    </div>
                    <p className="item-tech">{project.technologies}</p>
                    <p className="item-description">{project.description}</p>
                    {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer">View Project →</a>}
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div className="form-card">
                <div className="card-header">
                  <h2>Certifications</h2>
                  <button className="btn-add" onClick={() => addItem('certification')}>
                    + Add Certification
                  </button>
                </div>
                {resumeData.certifications.map(cert => (
                  <div key={cert.id} className="item-card">
                    <div className="item-header">
                      <h3>{cert.name}</h3>
                      <div className="item-actions">
                        <button onClick={() => editItem('certification', cert)}>✏️</button>
                        <button onClick={() => deleteItem('certification', cert.id)}>🗑️</button>
                      </div>
                    </div>
                    <p>{cert.issuer} | {cert.date}</p>
                    {cert.credentialId && <small>Credential ID: {cert.credentialId}</small>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Preview Tab */}
          {activeTab === 'preview' && (
            <div className="preview-section">
              <div className="preview-controls">
                <button className="btn-download" onClick={downloadPDF}>
                  📥 Download PDF
                </button>
              </div>
              <div ref={resumeRef} className="resume-preview" style={{ borderColor: resumeData.templates.color }}>
                {/* Header */}
                <div className="preview-header" style={{ borderBottomColor: resumeData.templates.color }}>
                  <h1>{resumeData.personal.firstName} {resumeData.personal.lastName}</h1>
                  <h2>{resumeData.personal.title}</h2>
                  <div className="contact-info">
                    <span>📧 {resumeData.personal.email}</span>
                    <span>📞 {resumeData.personal.phone}</span>
                    <span>📍 {resumeData.personal.location}</span>
                    {resumeData.personal.linkedin && <span>🔗 {resumeData.personal.linkedin}</span>}
                    {resumeData.personal.github && <span>💻 {resumeData.personal.github}</span>}
                  </div>
                </div>

                {/* Summary */}
                <div className="preview-section-content">
                  <h3 style={{ color: resumeData.templates.color }}>Professional Summary</h3>
                  <p>{resumeData.personal.summary}</p>
                </div>

                {/* Experience */}
                <div className="preview-section-content">
                  <h3 style={{ color: resumeData.templates.color }}>Work Experience</h3>
                  {resumeData.experience.map(exp => (
                    <div key={exp.id} className="preview-item">
                      <div className="preview-item-header">
                        <div>
                          <strong>{exp.position}</strong> - {exp.company}
                        </div>
                        <div className="preview-date">
                          {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                        </div>
                      </div>
                      <p className="preview-description">{exp.description}</p>
                    </div>
                  ))}
                </div>

                {/* Education */}
                <div className="preview-section-content">
                  <h3 style={{ color: resumeData.templates.color }}>Education</h3>
                  {resumeData.education.map(edu => (
                    <div key={edu.id} className="preview-item">
                      <div className="preview-item-header">
                        <div>
                          <strong>{edu.degree}</strong> in {edu.field} - {edu.institution}
                        </div>
                        <div className="preview-date">
                          {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                        </div>
                      </div>
                      <p className="preview-description">{edu.description}</p>
                    </div>
                  ))}
                </div>

                {/* Skills */}
                <div className="preview-section-content">
                  <h3 style={{ color: resumeData.templates.color }}>Skills</h3>
                  <div className="preview-skills">
                    <div>
                      <strong>Technical:</strong>
                      <div className="skill-bubbles">
                        {resumeData.skills.technical.map((skill, i) => (
                          <span key={i} className="skill-bubble">{skill}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <strong>Soft Skills:</strong>
                      <div className="skill-bubbles">
                        {resumeData.skills.soft.map((skill, i) => (
                          <span key={i} className="skill-bubble">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Projects */}
                <div className="preview-section-content">
                  <h3 style={{ color: resumeData.templates.color }}>Projects</h3>
                  {resumeData.projects.map(project => (
                    <div key={project.id} className="preview-item">
                      <div className="preview-item-header">
                        <strong>{project.name}</strong>
                      </div>
                      <p className="preview-tech">{project.technologies}</p>
                      <p className="preview-description">{project.description}</p>
                    </div>
                  ))}
                </div>

                {/* Certifications */}
                {resumeData.certifications.length > 0 && (
                  <div className="preview-section-content">
                    <h3 style={{ color: resumeData.templates.color }}>Certifications</h3>
                    {resumeData.certifications.map(cert => (
                      <div key={cert.id} className="preview-item">
                        <strong>{cert.name}</strong> - {cert.issuer} ({cert.date})
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Templates Tab */}
          {activeTab === 'templates' && (
            <div className="templates-section">
              <div className="form-card">
                <h2>Choose Template</h2>
                <div className="templates-grid">
                  {Object.entries(templates).map(([key, template]) => (
                    <div
                      key={key}
                      className={`template-card ${resumeData.templates.selected === key ? 'selected' : ''}`}
                      onClick={() => setResumeData({
                        ...resumeData,
                        templates: { ...resumeData.templates, selected: key }
                      })}
                    >
                      <div className="template-preview">
                        <div className="template-header" style={{ background: resumeData.templates.color }}></div>
                        <div className="template-content">
                          <div className="template-line"></div>
                          <div className="template-line short"></div>
                          <div className="template-line"></div>
                          <div className="template-line short"></div>
                        </div>
                      </div>
                      <h3>{template.name}</h3>
                      <p>{template.preview}</p>
                      {resumeData.templates.selected === key && (
                        <div className="selected-badge">✓ Selected</div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="form-group">
                  <label>Accent Color</label>
                  <input
                    type="color"
                    value={resumeData.templates.color}
                    onChange={(e) => setResumeData({
                      ...resumeData,
                      templates: { ...resumeData.templates, color: e.target.value }
                    })}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Add/Edit Modal */}
        {showAddModal && (
          <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>{editingItem ? 'Edit' : 'Add'} {modalType.charAt(0).toUpperCase() + modalType.slice(1)}</h2>
              
              {modalType === 'experience' && (
                <>
                  <div className="form-group">
                    <label>Company</label>
                    <input
                      type="text"
                      value={tempItem.company || ''}
                      onChange={(e) => setTempItem({ ...tempItem, company: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Position</label>
                    <input
                      type="text"
                      value={tempItem.position || ''}
                      onChange={(e) => setTempItem({ ...tempItem, position: e.target.value })}
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Start Date</label>
                      <input
                        type="month"
                        value={tempItem.startDate || ''}
                        onChange={(e) => setTempItem({ ...tempItem, startDate: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>End Date</label>
                      <input
                        type="month"
                        value={tempItem.endDate || ''}
                        onChange={(e) => setTempItem({ ...tempItem, endDate: e.target.value })}
                        disabled={tempItem.current}
                      />
                    </div>
                  </div>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={tempItem.current || false}
                      onChange={(e) => setTempItem({ ...tempItem, current: e.target.checked })}
                    />
                    I currently work here
                  </label>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      rows="4"
                      value={tempItem.description || ''}
                      onChange={(e) => setTempItem({ ...tempItem, description: e.target.value })}
                      placeholder="Describe your responsibilities and achievements..."
                    />
                  </div>
                </>
              )}

              {modalType === 'education' && (
                <>
                  <div className="form-group">
                    <label>Institution</label>
                    <input
                      type="text"
                      value={tempItem.institution || ''}
                      onChange={(e) => setTempItem({ ...tempItem, institution: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Degree</label>
                    <input
                      type="text"
                      value={tempItem.degree || ''}
                      onChange={(e) => setTempItem({ ...tempItem, degree: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Field of Study</label>
                    <input
                      type="text"
                      value={tempItem.field || ''}
                      onChange={(e) => setTempItem({ ...tempItem, field: e.target.value })}
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Start Date</label>
                      <input
                        type="month"
                        value={tempItem.startDate || ''}
                        onChange={(e) => setTempItem({ ...tempItem, startDate: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>End Date</label>
                      <input
                        type="month"
                        value={tempItem.endDate || ''}
                        onChange={(e) => setTempItem({ ...tempItem, endDate: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      rows="3"
                      value={tempItem.description || ''}
                      onChange={(e) => setTempItem({ ...tempItem, description: e.target.value })}
                    />
                  </div>
                </>
              )}

              {modalType === 'project' && (
                <>
                  <div className="form-group">
                    <label>Project Name</label>
                    <input
                      type="text"
                      value={tempItem.name || ''}
                      onChange={(e) => setTempItem({ ...tempItem, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Technologies Used</label>
                    <input
                      type="text"
                      value={tempItem.technologies || ''}
                      onChange={(e) => setTempItem({ ...tempItem, technologies: e.target.value })}
                      placeholder="React, Node.js, MongoDB"
                    />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      rows="4"
                      value={tempItem.description || ''}
                      onChange={(e) => setTempItem({ ...tempItem, description: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Project Link (optional)</label>
                    <input
                      type="url"
                      value={tempItem.link || ''}
                      onChange={(e) => setTempItem({ ...tempItem, link: e.target.value })}
                      placeholder="https://github.com/..."
                    />
                  </div>
                </>
              )}

              {modalType === 'certification' && (
                <>
                  <div className="form-group">
                    <label>Certification Name</label>
                    <input
                      type="text"
                      value={tempItem.name || ''}
                      onChange={(e) => setTempItem({ ...tempItem, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Issuing Organization</label>
                    <input
                      type="text"
                      value={tempItem.issuer || ''}
                      onChange={(e) => setTempItem({ ...tempItem, issuer: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Date Earned</label>
                    <input
                      type="text"
                      value={tempItem.date || ''}
                      onChange={(e) => setTempItem({ ...tempItem, date: e.target.value })}
                      placeholder="2023"
                    />
                  </div>
                  <div className="form-group">
                    <label>Credential ID (optional)</label>
                    <input
                      type="text"
                      value={tempItem.credentialId || ''}
                      onChange={(e) => setTempItem({ ...tempItem, credentialId: e.target.value })}
                    />
                  </div>
                </>
              )}

              <div className="modal-actions">
                <button onClick={() => setShowAddModal(false)}>Cancel</button>
                <button className="btn-primary" onClick={saveItem}>Save</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .resume-builder {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px;
        }

        .builder-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .builder-header h1 {
          margin: 0;
          color: #333;
        }

        .header-actions {
          display: flex;
          gap: 15px;
        }

        .btn-preview, .btn-download {
          padding: 10px 20px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 14px;
        }

        .btn-preview {
          background: #6c757d;
          color: white;
        }

        .btn-download {
          background: #4CAF50;
          color: white;
        }

        .builder-tabs {
          display: flex;
          gap: 10px;
          margin-bottom: 30px;
          border-bottom: 2px solid #f0f0f0;
        }

        .tab {
          padding: 10px 20px;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 16px;
          color: #666;
          transition: all 0.3s;
        }

        .tab.active {
          color: #2196F3;
          border-bottom: 2px solid #2196F3;
          margin-bottom: -2px;
        }

        .form-card {
          background: white;
          border-radius: 10px;
          padding: 25px;
          margin-bottom: 25px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .form-card h2 {
          margin: 0 0 20px 0;
          color: #333;
          font-size: 20px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }

        .form-group {
          margin-bottom: 15px;
        }

        .form-group.full-width {
          grid-column: 1 / -1;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          color: #555;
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

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 10px 0;
          cursor: pointer;
        }

        .btn-add {
          padding: 8px 16px;
          background: #4CAF50;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }

        .item-card {
          background: #f8f9fa;
          padding: 15px;
          margin-bottom: 15px;
          border-radius: 8px;
        }

        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          margin-bottom: 10px;
        }

        .item-header h3 {
          margin: 0;
          color: #333;
        }

        .item-actions {
          display: flex;
          gap: 10px;
        }

        .item-actions button {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 16px;
        }

        .item-date {
          color: #666;
          font-size: 14px;
          margin: 5px 0;
        }

        .item-tech {
          color: #2196F3;
          font-size: 13px;
          margin: 5px 0;
        }

        .item-description {
          color: #555;
          margin-top: 10px;
          white-space: pre-wrap;
        }

        .skills-section {
          display: grid;
          gap: 20px;
        }

        .skills-group label {
          font-weight: 500;
          margin-bottom: 10px;
          display: block;
        }

        .skills-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 10px;
        }

        .skill-tag {
          background: #e3f2fd;
          padding: 5px 10px;
          border-radius: 5px;
          font-size: 13px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .skill-tag button {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 14px;
          color: #f44336;
        }

        .add-skill input {
          width: 100%;
          padding: 8px;
          border: 1px solid #ddd;
          border-radius: 5px;
        }

        /* Preview Styles */
        .preview-section {
          background: #f5f5f5;
          padding: 30px;
          border-radius: 10px;
        }

        .preview-controls {
          text-align: right;
          margin-bottom: 20px;
        }

        .resume-preview {
          background: white;
          max-width: 800px;
          margin: 0 auto;
          padding: 40px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          border-top: 4px solid;
        }

        .preview-header {
          text-align: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 2px solid;
        }

        .preview-header h1 {
          margin: 0 0 5px 0;
          color: #333;
        }

        .preview-header h2 {
          margin: 0 0 15px 0;
          color: #666;
          font-size: 18px;
        }

        .contact-info {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 15px;
          font-size: 12px;
          color: #666;
        }

        .preview-section-content {
          margin-bottom: 25px;
        }

        .preview-section-content h3 {
          margin: 0 0 15px 0;
          font-size: 18px;
          border-bottom: 2px solid #f0f0f0;
          padding-bottom: 5px;
        }

        .preview-item {
          margin-bottom: 20px;
        }

        .preview-item-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 5px;
        }

        .preview-date {
          color: #666;
          font-size: 14px;
        }

        .preview-description {
          color: #555;
          margin: 5px 0 0 0;
          white-space: pre-wrap;
        }

        .preview-tech {
          color: #2196F3;
          font-size: 13px;
          margin: 5px 0;
        }

        .preview-skills {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .skill-bubbles {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 5px;
        }

        .skill-bubble {
          background: #e3f2fd;
          padding: 5px 12px;
          border-radius: 15px;
          font-size: 13px;
        }

        /* Templates Styles */
        .templates-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        .template-card {
          border: 2px solid #e0e0e0;
          border-radius: 10px;
          padding: 20px;
          cursor: pointer;
          transition: all 0.3s;
          position: relative;
        }

        .template-card:hover {
          border-color: #2196F3;
          transform: translateY(-5px);
        }

        .template-card.selected {
          border-color: #2196F3;
          background: #f0f8ff;
        }

        .template-preview {
          height: 150px;
          background: #f5f5f5;
          border-radius: 5px;
          margin-bottom: 15px;
          overflow: hidden;
        }

        .template-header {
          height: 40px;
          background: #2196F3;
        }

        .template-content {
          padding: 15px;
        }

        .template-line {
          height: 8px;
          background: #e0e0e0;
          margin-bottom: 10px;
          border-radius: 4px;
        }

        .template-line.short {
          width: 60%;
        }

        .selected-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          background: #4CAF50;
          color: white;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
        }

        /* Modal Styles */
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
          max-width: 600px;
          max-height: 80vh;
          overflow-y: auto;
        }

        .modal-actions {
          display: flex;
          gap: 10px;
          justify-content: flex-end;
          margin-top: 20px;
        }

        .modal-actions button {
          padding: 10px 20px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }

        .btn-primary {
          background: #2196F3;
          color: white;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          
          .preview-item-header {
            flex-direction: column;
          }
          
          .contact-info {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </DashboardLayout>
  );
};

export default ResumeBuilder;