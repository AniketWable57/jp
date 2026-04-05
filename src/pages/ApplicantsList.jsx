import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useJob } from '../context/JobContext';
import {
  Box,
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  IconButton,
  Avatar,
  Rating,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  Grid,
  Card,
  CardContent,
  CardActions,
  Tabs,
  Tab,
  Pagination,
  Alert,
  Snackbar,
  CircularProgress,
  Tooltip,
  Badge
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Download as DownloadIcon,
  Visibility as ViewIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Schedule as ScheduleIcon,
  Description as DescriptionIcon,
  MoreVert as MoreVertIcon
} from '@mui/icons-material';
import { format } from 'date-fns';

const ApplicantsList = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getJobById, updateApplicationStatus } = useJob();
  
  const [job, setJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [filteredApplicants, setFilteredApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tabValue, setTabValue] = useState(0);
  const [page, setPage] = useState(1);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedForAction, setSelectedForAction] = useState(null);
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  
  const itemsPerPage = 10;

  useEffect(() => {
    fetchJobAndApplicants();
  }, [jobId]);

  useEffect(() => {
    filterAndSortApplicants();
  }, [applicants, searchTerm, statusFilter, sortBy, sortOrder]);

  const fetchJobAndApplicants = async () => {
    setLoading(true);
    try {
      // Fetch job details
      const jobData = await getJobById(jobId);
      setJob(jobData);
      
      // Fetch applicants for this job
      // This would typically be an API call to get applicants for a specific job
      const mockApplicants = [
        {
          id: 1,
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
          education: 'MS in Computer Science',
          skills: ['React', 'Node.js', 'Python', 'MongoDB'],
          resume: 'john_smith_resume.pdf',
          coverLetter: 'I am very interested in this position...',
          rating: 4,
          notes: 'Strong technical background',
          interviewDate: null
        },
        {
          id: 2,
          userId: 102,
          name: 'Sarah Johnson',
          email: 'sarah.j@example.com',
          phone: '+1 (555) 234-5678',
          location: 'San Francisco, CA',
          avatar: 'https://i.pravatar.cc/150?img=2',
          appliedDate: '2024-01-14T14:15:00Z',
          status: 'reviewing',
          experience: 3,
          currentCompany: 'Startup Inc',
          currentPosition: 'Frontend Developer',
          education: 'BS in Web Development',
          skills: ['React', 'Vue.js', 'JavaScript', 'CSS'],
          resume: 'sarah_johnson_resume.pdf',
          coverLetter: 'I have been following your company...',
          rating: 5,
          notes: 'Excellent portfolio',
          interviewDate: '2024-01-20T11:00:00Z'
        },
        {
          id: 3,
          userId: 103,
          name: 'Michael Chen',
          email: 'michael.chen@example.com',
          phone: '+1 (555) 345-6789',
          location: 'Austin, TX',
          avatar: 'https://i.pravatar.cc/150?img=3',
          appliedDate: '2024-01-13T09:45:00Z',
          status: 'interviewed',
          experience: 7,
          currentCompany: 'Enterprise Solutions',
          currentPosition: 'Tech Lead',
          education: 'PhD in Computer Science',
          skills: ['Java', 'Spring Boot', 'AWS', 'Microservices'],
          resume: 'michael_chen_resume.pdf',
          coverLetter: 'With my extensive experience...',
          rating: 5,
          notes: 'Great leadership skills',
          interviewDate: '2024-01-18T14:30:00Z'
        },
        {
          id: 4,
          userId: 104,
          name: 'Emily Davis',
          email: 'emily.d@example.com',
          phone: '+1 (555) 456-7890',
          location: 'Seattle, WA',
          avatar: 'https://i.pravatar.cc/150?img=4',
          appliedDate: '2024-01-12T11:20:00Z',
          status: 'accepted',
          experience: 4,
          currentCompany: 'Software House',
          currentPosition: 'Full Stack Developer',
          education: 'BS in Software Engineering',
          skills: ['Angular', 'Node.js', 'TypeScript', 'PostgreSQL'],
          resume: 'emily_davis_resume.pdf',
          coverLetter: 'I am excited to apply for...',
          rating: 4,
          notes: 'Strong communication skills',
          interviewDate: '2024-01-16T10:00:00Z'
        },
        {
          id: 5,
          userId: 105,
          name: 'David Wilson',
          email: 'david.w@example.com',
          phone: '+1 (555) 567-8901',
          location: 'Chicago, IL',
          avatar: 'https://i.pravatar.cc/150?img=5',
          appliedDate: '2024-01-11T16:00:00Z',
          status: 'rejected',
          experience: 2,
          currentCompany: 'Small Biz',
          currentPosition: 'Junior Developer',
          education: 'Associate Degree',
          skills: ['HTML', 'CSS', 'JavaScript', 'PHP'],
          resume: 'david_wilson_resume.pdf',
          coverLetter: 'Looking for growth opportunities...',
          rating: 3,
          notes: 'Needs more experience',
          interviewDate: null
        }
      ];
      
      setApplicants(mockApplicants);
    } catch (error) {
      console.error('Error fetching applicants:', error);
      setSnackbar({
        open: true,
        message: 'Error loading applicants',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortApplicants = () => {
    let filtered = [...applicants];
    
    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(applicant => applicant.status === statusFilter);
    }
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(applicant =>
        applicant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        applicant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        applicant.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    // Sort applicants
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.appliedDate) - new Date(b.appliedDate);
          break;
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'experience':
          comparison = a.experience - b.experience;
          break;
        case 'rating':
          comparison = a.rating - b.rating;
          break;
        default:
          comparison = 0;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });
    
    setFilteredApplicants(filtered);
    setPage(1);
  };

  const handleStatusChange = async () => {
    if (!selectedForAction || !newStatus) return;
    
    try {
      await updateApplicationStatus(selectedForAction.id, newStatus);
      
      // Update local state
      setApplicants(prev =>
        prev.map(applicant =>
          applicant.id === selectedForAction.id
            ? { ...applicant, status: newStatus }
            : applicant
        )
      );
      
      setSnackbar({
        open: true,
        message: `Application status updated to ${newStatus}`,
        severity: 'success'
      });
      
      setStatusDialogOpen(false);
      setAnchorEl(null);
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Error updating status',
        severity: 'error'
      });
    }
  };

  const handleViewApplicant = (applicantId) => {
    navigate(`/applicant/${applicantId}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'warning';
      case 'reviewing': return 'info';
      case 'interviewed': return 'primary';
      case 'accepted': return 'success';
      case 'rejected': return 'error';
      default: return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'pending': return 'Pending Review';
      case 'reviewing': return 'Under Review';
      case 'interviewed': return 'Interviewed';
      case 'accepted': return 'Accepted';
      case 'rejected': return 'Rejected';
      default: return status;
    }
  };

  const paginatedApplicants = filteredApplicants.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const getStatistics = () => {
    return {
      total: applicants.length,
      pending: applicants.filter(a => a.status === 'pending').length,
      reviewing: applicants.filter(a => a.status === 'reviewing').length,
      interviewed: applicants.filter(a => a.status === 'interviewed').length,
      accepted: applicants.filter(a => a.status === 'accepted').length,
      rejected: applicants.filter(a => a.status === 'rejected').length
    };
  };

  const stats = getStatistics();

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box mb={4}>
        <Typography variant="h4" gutterBottom>
          Applicants for {job?.title || 'Position'}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Review and manage all applicants for this position
        </Typography>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Applicants
              </Typography>
              <Typography variant="h4">{stats.total}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ borderTop: 3, borderColor: 'warning.main' }}>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Pending
              </Typography>
              <Typography variant="h4" color="warning.main">{stats.pending}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ borderTop: 3, borderColor: 'info.main' }}>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Under Review
              </Typography>
              <Typography variant="h4" color="info.main">{stats.reviewing}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ borderTop: 3, borderColor: 'success.main' }}>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Accepted
              </Typography>
              <Typography variant="h4" color="success.main">{stats.accepted}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ borderTop: 3, borderColor: 'error.main' }}>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Rejected
              </Typography>
              <Typography variant="h4" color="error.main">{stats.rejected}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters and Search */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search by name, email, or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                )
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Status Filter</InputLabel>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                label="Status Filter"
              >
                <MenuItem value="all">All Statuses</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="reviewing">Under Review</MenuItem>
                <MenuItem value="interviewed">Interviewed</MenuItem>
                <MenuItem value="accepted">Accepted</MenuItem>
                <MenuItem value="rejected">Rejected</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                label="Sort By"
              >
                <MenuItem value="date">Application Date</MenuItem>
                <MenuItem value="name">Name</MenuItem>
                <MenuItem value="experience">Experience</MenuItem>
                <MenuItem value="rating">Rating</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={() => {
                // Implement CSV export
                console.log('Export to CSV');
              }}
            >
              Export
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Applicants Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: 'grey.50' }}>
              <TableCell>Applicant</TableCell>
              <TableCell>Contact</TableCell>
              <TableCell>Applied Date</TableCell>
              <TableCell>Experience</TableCell>
              <TableCell>Skills</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedApplicants.map((applicant) => (
              <TableRow key={applicant.id} hover>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={2}>
                    <Avatar src={applicant.avatar} />
                    <Box>
                      <Typography variant="subtitle2">{applicant.name}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {applicant.currentPosition} at {applicant.currentCompany}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{applicant.email}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {applicant.phone}
                  </Typography>
                </TableCell>
                <TableCell>
                  {format(new Date(applicant.appliedDate), 'MMM dd, yyyy')}
                </TableCell>
                <TableCell>{applicant.experience} years</TableCell>
                <TableCell>
                  <Box display="flex" gap={0.5} flexWrap="wrap">
                    {applicant.skills.slice(0, 2).map((skill, idx) => (
                      <Chip key={idx} label={skill} size="small" />
                    ))}
                    {applicant.skills.length > 2 && (
                      <Chip label={`+${applicant.skills.length - 2}`} size="small" />
                    )}
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    label={getStatusLabel(applicant.status)}
                    color={getStatusColor(applicant.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Rating value={applicant.rating} readOnly size="small" />
                </TableCell>
                <TableCell align="center">
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      onClick={() => handleViewApplicant(applicant.id)}
                    >
                      <ViewIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Change Status">
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        setAnchorEl(e.currentTarget);
                        setSelectedForAction(applicant);
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {filteredApplicants.length === 0 && (
          <Box textAlign="center" py={4}>
            <Typography color="text.secondary">No applicants found</Typography>
          </Box>
        )}
      </TableContainer>

      {/* Pagination */}
      {filteredApplicants.length > 0 && (
        <Box display="flex" justifyContent="center" mt={3}>
          <Pagination
            count={Math.ceil(filteredApplicants.length / itemsPerPage)}
            page={page}
            onChange={(e, value) => setPage(value)}
            color="primary"
          />
        </Box>
      )}

      {/* Status Change Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem onClick={() => {
          setNewStatus('pending');
          setStatusDialogOpen(true);
        }}>
          <Chip label="Pending" color="warning" size="small" sx={{ mr: 1 }} />
          Set as Pending
        </MenuItem>
        <MenuItem onClick={() => {
          setNewStatus('reviewing');
          setStatusDialogOpen(true);
        }}>
          <Chip label="Under Review" color="info" size="small" sx={{ mr: 1 }} />
          Set as Under Review
        </MenuItem>
        <MenuItem onClick={() => {
          setNewStatus('interviewed');
          setStatusDialogOpen(true);
        }}>
          <Chip label="Interviewed" color="primary" size="small" sx={{ mr: 1 }} />
          Set as Interviewed
        </MenuItem>
        <MenuItem onClick={() => {
          setNewStatus('accepted');
          setStatusDialogOpen(true);
        }}>
          <Chip label="Accepted" color="success" size="small" sx={{ mr: 1 }} />
          Accept Application
        </MenuItem>
        <MenuItem onClick={() => {
          setNewStatus('rejected');
          setStatusDialogOpen(true);
        }}>
          <Chip label="Rejected" color="error" size="small" sx={{ mr: 1 }} />
          Reject Application
        </MenuItem>
      </Menu>

      {/* Status Change Dialog */}
      <Dialog open={statusDialogOpen} onClose={() => setStatusDialogOpen(false)}>
        <DialogTitle>Change Application Status</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to change the status of {selectedForAction?.name}'s application to "{newStatus}"?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setStatusDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleStatusChange} variant="contained" color="primary">
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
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

export default ApplicantsList;