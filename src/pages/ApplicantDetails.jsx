import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useJob } from '../context/JobContext';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Avatar,
  Chip,
  Button,
  Rating,
  Divider,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Snackbar,
  CircularProgress,
  Tooltip,
  Stepper,
  Step,
  StepLabel,
  StepContent
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  Description as DescriptionIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Star as StarIcon,
  Message as MessageIcon,
  Download as DownloadIcon,
  CalendarToday as CalendarIcon,
  AccessTime as TimeIcon
} from '@mui/icons-material';
import { format } from 'date-fns';

const ApplicantDetails = () => {
  const { applicantId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { updateApplicationStatus, scheduleInterview } = useJob();
  
  const [applicant, setApplicant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [interviewDialogOpen, setInterviewDialogOpen] = useState(false);
  const [interviewDetails, setInterviewDetails] = useState({
    date: '',
    time: '',
    location: '',
    type: 'online',
    notes: ''
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [notes, setNotes] = useState('');
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    fetchApplicantDetails();
  }, [applicantId]);

  const fetchApplicantDetails = async () => {
    setLoading(true);
    try {
      // This would be an API call to get applicant details
      const mockApplicant = {
        id: parseInt(applicantId),
        userId: 101,
        name: 'John Smith',
        email: 'john.smith@example.com',
        phone: '+1 (555) 123-4567',
        location: 'New York, NY',
        avatar: 'https://i.pravatar.cc/150?img=1',
        appliedDate: '2024-01-15T10:30:00Z',
        status: 'pending',
        experience: 5,
        currentCompany: 'Tech Corp',
        currentPosition: 'Senior Developer',
        previousCompanies: [
          { name: 'Google', position: 'Software Engineer', duration: '2018-2021' },
          { name: 'Microsoft', position: 'Junior Developer', duration: '2016-2018' }
        ],
        education: {
          degree: 'MS in Computer Science',
          institution: 'Stanford University',
          year: '2016',
          gpa: '3.8'
        },
        certifications: [
          'AWS Certified Solutions Architect',
          'Google Cloud Professional Developer'
        ],
        skills: ['React', 'Node.js', 'Python', 'MongoDB', 'TypeScript', 'Docker'],
        resume: 'john_smith_resume.pdf',
        coverLetter: `Dear Hiring Manager,

I am writing to express my strong interest in the Senior Developer position at your company. With over 5 years of experience in full-stack development, I believe I would be a great addition to your team.

Throughout my career at Tech Corp, I have successfully led multiple projects from conception to deployment, improving system efficiency by 30%. I am particularly drawn to your company's innovative approach to technology and commitment to excellence.

I look forward to the opportunity to discuss how my skills and experiences align with your needs.

Best regards,
John Smith`,
        portfolio: 'https://johnsmith.dev',
        linkedin: 'https://linkedin.com/in/johnsmith',
        github: 'https://github.com/johnsmith',
        rating: 4,
        notes: 'Strong technical background with excellent communication skills. Led successful projects.',
        interviewDate: null,
        interviewFeedback: '',
        applicationHistory: [
          { status: 'applied', date: '2024-01-15T10:30:00Z', note: 'Application submitted' },
          { status: 'reviewing', date: '2024-01-16T09:00:00Z', note: 'Application under review' }
        ]
      };
      
      setApplicant(mockApplicant);
      setActiveStep(mockApplicant.applicationHistory.length - 1);
    } catch (error) {
      console.error('Error fetching applicant details:', error);
      setSnackbar({
        open: true,
        message: 'Error loading applicant details',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async () => {
    try {
      await updateApplicationStatus(applicant.id, newStatus);
      
      const newHistoryEntry = {
        status: newStatus,
        date: new Date().toISOString(),
        note: `Status changed to ${newStatus}`
      };
      
      setApplicant({
        ...applicant,
        status: newStatus,
        applicationHistory: [...applicant.applicationHistory, newHistoryEntry]
      });
      
      setSnackbar({
        open: true,
        message: `Status updated to ${newStatus}`,
        severity: 'success'
      });
      
      setStatusDialogOpen(false);
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Error updating status',
        severity: 'error'
      });
    }
  };

  const handleScheduleInterview = async () => {
    try {
      await scheduleInterview(applicant.id, interviewDetails);
      
      const interviewDateTime = `${interviewDetails.date} ${interviewDetails.time}`;
      const newHistoryEntry = {
        status: 'interview_scheduled',
        date: new Date().toISOString(),
        note: `Interview scheduled for ${format(new Date(interviewDateTime), 'PPP p')}`
      };
      
      setApplicant({
        ...applicant,
        interviewDate: interviewDateTime,
        status: 'reviewing',
        applicationHistory: [...applicant.applicationHistory, newHistoryEntry]
      });
      
      setSnackbar({
        open: true,
        message: 'Interview scheduled successfully',
        severity: 'success'
      });
      
      setInterviewDialogOpen(false);
      setInterviewDetails({
        date: '',
        time: '',
        location: '',
        type: 'online',
        notes: ''
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Error scheduling interview',
        severity: 'error'
      });
    }
  };

  const handleSaveNotes = async () => {
    setApplicant({ ...applicant, notes });
    setSnackbar({
      open: true,
      message: 'Notes saved successfully',
      severity: 'success'
    });
  };

  const handleDownloadResume = () => {
    // Implement resume download
    console.log('Downloading resume:', applicant.resume);
    window.open(`/api/resumes/${applicant.resume}`, '_blank');
  };

  const getStatusColor = (status) => {
    const colors = {
      applied: 'info',
      reviewing: 'warning',
      interview_scheduled: 'primary',
      interviewed: 'secondary',
      accepted: 'success',
      rejected: 'error'
    };
    return colors[status] || 'default';
  };

  const getStatusLabel = (status) => {
    const labels = {
      applied: 'Applied',
      reviewing: 'Under Review',
      interview_scheduled: 'Interview Scheduled',
      interviewed: 'Interviewed',
      accepted: 'Accepted',
      rejected: 'Rejected'
    };
    return labels[status] || status;
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (!applicant) {
    return (
      <Container>
        <Typography>Applicant not found</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box display="flex" alignItems="center" mb={3}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 2 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" component="h1">
          Applicant Details
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Left Column - Personal Information */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box display="flex" flexDirection="column" alignItems="center" mb={2}>
              <Avatar src={applicant.avatar} sx={{ width: 120, height: 120, mb: 2 }} />
              <Typography variant="h5" gutterBottom>
                {applicant.name}
              </Typography>
              <Chip
                label={getStatusLabel(applicant.status)}
                color={getStatusColor(applicant.status)}
                sx={{ mb: 1 }}
              />
              <Rating value={applicant.rating} readOnly />
            </Box>

            <Divider sx={{ my: 2 }} />

            <List dense>
              <ListItem>
                <ListItemIcon><EmailIcon /></ListItemIcon>
                <ListItemText primary="Email" secondary={applicant.email} />
              </ListItem>
              <ListItem>
                <ListItemIcon><PhoneIcon /></ListItemIcon>
                <ListItemText primary="Phone" secondary={applicant.phone} />
              </ListItem>
              <ListItem>
                <ListItemIcon><LocationIcon /></ListItemIcon>
                <ListItemText primary="Location" secondary={applicant.location} />
              </ListItem>
              <ListItem>
                <ListItemIcon><WorkIcon /></ListItemIcon>
                <ListItemText 
                  primary="Current Position" 
                  secondary={`${applicant.currentPosition} at ${applicant.currentCompany}`}
                />
              </ListItem>
              <ListItem>
                <ListItemIcon><SchoolIcon /></ListItemIcon>
                <ListItemText 
                  primary="Education" 
                  secondary={`${applicant.education.degree} from ${applicant.education.institution}`}
                />
              </ListItem>
            </List>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle1" gutterBottom>
              Skills
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
              {applicant.skills.map((skill, idx) => (
                <Chip key={idx} label={skill} size="small" color="primary" variant="outlined" />
              ))}
            </Box>

            <Typography variant="subtitle1" gutterBottom>
              Certifications
            </Typography>
            <List dense>
              {applicant.certifications.map((cert, idx) => (
                <ListItem key={idx}>
                  <ListItemIcon><CheckCircleIcon color="success" fontSize="small" /></ListItemIcon>
                  <ListItemText primary={cert} />
                </ListItem>
              ))}
            </List>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle1" gutterBottom>
              Links
            </Typography>
            <Box display="flex" gap={1}>
              {applicant.portfolio && (
                <Button size="small" href={applicant.portfolio} target="_blank">
                  Portfolio
                </Button>
              )}
              {applicant.linkedin && (
                <Button size="small" href={applicant.linkedin} target="_blank">
                  LinkedIn
                </Button>
              )}
              {applicant.github && (
                <Button size="small" href={applicant.github} target="_blank">
                  GitHub
                </Button>
              )}
            </Box>
          </Paper>

          {/* Actions Card */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Actions
            </Typography>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<MessageIcon />}
                  onClick={() => navigate(`/messages?user=${applicant.userId}`)}
                >
                  Send Message
                </Button>
              </Grid>
              <Grid item xs={12}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={handleDownloadResume}
                >
                  Download Resume
                </Button>
              </Grid>
              <Grid item xs={12}>
                <Button
                  fullWidth
                  variant="outlined"
                  color="primary"
                  startIcon={<CalendarIcon />}
                  onClick={() => setInterviewDialogOpen(true)}
                >
                  Schedule Interview
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  fullWidth
                  variant="outlined"
                  color="success"
                  startIcon={<CheckCircleIcon />}
                  onClick={() => {
                    setNewStatus('accepted');
                    setStatusDialogOpen(true);
                  }}
                >
                  Accept
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  fullWidth
                  variant="outlined"
                  color="error"
                  startIcon={<CancelIcon />}
                  onClick={() => {
                    setNewStatus('rejected');
                    setStatusDialogOpen(true);
                  }}
                >
                  Reject
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Right Column - Detailed Information */}
        <Grid item xs={12} md={8}>
          {/* Application Progress */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Application Progress
            </Typography>
            <Stepper activeStep={activeStep} orientation="vertical">
              {applicant.applicationHistory.map((history, idx) => (
                <Step key={idx}>
                  <StepLabel StepIconComponent={() => (
                    <Chip
                      label={getStatusLabel(history.status)}
                      color={getStatusColor(history.status)}
                      size="small"
                    />
                  )}>
                    <Typography variant="body2" color="text.secondary">
                      {format(new Date(history.date), 'PPP p')}
                    </Typography>
                    <Typography variant="body1">
                      {history.note}
                    </Typography>
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Paper>

          {/* Cover Letter */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Cover Letter
            </Typography>
            <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
              {applicant.coverLetter}
            </Typography>
          </Paper>

          {/* Work Experience */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Work Experience
            </Typography>
            {applicant.previousCompanies.map((company, idx) => (
              <Box key={idx} mb={2}>
                <Typography variant="subtitle1">
                  {company.position} at {company.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {company.duration}
                </Typography>
              </Box>
            ))}
          </Paper>

          {/* Interview Details (if scheduled) */}
          {applicant.interviewDate && (
            <Paper sx={{ p: 3, mb: 3, bgcolor: 'primary.50' }}>
              <Typography variant="h6" gutterBottom>
                Scheduled Interview
              </Typography>
              <Box display="flex" alignItems="center" gap={2}>
                <CalendarIcon color="primary" />
                <Typography>
                  {format(new Date(applicant.interviewDate), 'PPPP')}
                </Typography>
                <TimeIcon color="primary" />
                <Typography>
                  {format(new Date(applicant.interviewDate), 'p')}
                </Typography>
              </Box>
            </Paper>
          )}

          {/* Notes Section */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Recruiter Notes
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={4}
              value={notes || applicant.notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes about this candidate..."
              variant="outlined"
              sx={{ mb: 2 }}
            />
            <Button variant="contained" onClick={handleSaveNotes}>
              Save Notes
            </Button>
          </Paper>
        </Grid>
      </Grid>

      {/* Status Change Dialog */}
      <Dialog open={statusDialogOpen} onClose={() => setStatusDialogOpen(false)}>
        <DialogTitle>Change Application Status</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to change {applicant.name}'s application status to "{newStatus}"?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setStatusDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleStatusChange} variant="contained" color="primary">
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      {/* Schedule Interview Dialog */}
      <Dialog 
        open={interviewDialogOpen} 
        onClose={() => setInterviewDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Schedule Interview</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Date"
                type="date"
                value={interviewDetails.date}
                onChange={(e) => setInterviewDetails({ ...interviewDetails, date: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Time"
                type="time"
                value={interviewDetails.time}
                onChange={(e) => setInterviewDetails({ ...interviewDetails, time: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Location/Meeting Link"
                value={interviewDetails.location}
                onChange={(e) => setInterviewDetails({ ...interviewDetails, location: e.target.value })}
                placeholder="e.g., Zoom link or office address"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                select
                label="Interview Type"
                value={interviewDetails.type}
                onChange={(e) => setInterviewDetails({ ...interviewDetails, type: e.target.value })}
                SelectProps={{ native: true }}
              >
                <option value="online">Online</option>
                <option value="in-person">In-Person</option>
                <option value="phone">Phone</option>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Additional Notes"
                value={interviewDetails.notes}
                onChange={(e) => setInterviewDetails({ ...interviewDetails, notes: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInterviewDialogOpen(false)}>Cancel</Button>
          <Button 
            onClick={handleScheduleInterview} 
            variant="contained" 
            disabled={!interviewDetails.date || !interviewDetails.time}
          >
            Schedule
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ApplicantDetails;