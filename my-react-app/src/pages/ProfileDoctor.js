import { useState, useEffect, useReducer, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import React from 'react';

import { createTheme, ThemeProvider } from '@mui/material/styles';
import { 
  Box, Typography, CircularProgress, Button, Dialog, DialogActions, 
  DialogContent, DialogTitle, TextField, Avatar, Tabs, Tab, Paper,
  Badge, IconButton, Divider, List, ListItem, ListItemAvatar, 
  ListItemText, ListItemSecondaryAction, Chip, Grid, Tooltip
} from '@mui/material';
import { 
  Edit as EditIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  Event as EventIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Home as HomeIcon,
  Cake as CakeIcon,
  MedicalServices as MedicalServicesIcon,
  Star as StarIcon,
  History as HistoryIcon,
  AccessTime as AccessTimeIcon,
  DoneAll as DoneAllIcon,
  Cancel as CancelIcon,
  Info as InfoIcon,
  Notifications as NotificationsIcon,
  Schedule as ScheduleIcon
} from '@mui/icons-material';
import axios from "axios";
import { useAlert } from '../CreateContext.js/AlertContext';
import CustomNavbar from "../compontets/Navbar";
import { format, parseISO } from 'date-fns';
import ar from 'date-fns/locale/ar';

const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: {
      main: '#2977D5',
    },
    secondary: {
      main: '#44C6E9',
    },
    success: {
      main: '#4CAF50',
    },
    warning: {
      main: '#FFA500',
    },
    error: {
      main: '#F44336',
    },
  },
});

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function StatCard({ icon, title, value, color }) {
  return (
    <Paper sx={{ 
      p: 2, 
      height: '100%',
      borderLeft: `4px solid ${color}`,
      borderRadius: 1,
      transition: 'transform 0.3s',
      '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
      }
    }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        {icon}
        <Typography variant="body2" sx={{ ml: 1 }}>{title}</Typography>
      </Box>
      <Typography variant="h4" fontWeight="bold">{value}</Typography>
    </Paper>
  );
}

const BookingItem = React.memo(({ booking, onApprove, onReject, onComplete, onViewDetails, actionLoading }) => {
  const statusColor = booking.status === 'approved' ? 'success' : 
                     booking.status === 'rejected' ? 'error' : 
                     booking.status === 'completed' ? 'primary' : 'warning';
  
  const statusLabel = booking.status === 'approved' ? 'مقبول' : 
                     booking.status === 'rejected' ? 'مرفوض' : 
                     booking.status === 'completed' ? 'مكتمل' : 'قيد الانتظار';

  const canApproveReject = booking.status === 'pending';
  const canComplete = booking.status === 'approved';

  return (
    <ListItem 
      sx={{ 
        borderBottom: '1px solid',
        borderColor: 'divider',
        '&:hover': { bgcolor: 'action.hover' }
      }}
    >
      <ListItemAvatar>
        <Avatar sx={{ bgcolor: 'secondary.light' }}>
          <PersonIcon />
        </Avatar>
      </ListItemAvatar>
      <ListItemText
        primary={
          <Typography fontWeight="bold">
            حجز من {booking.patient?.name || 'غير معروف'}
          </Typography>
        }
        secondary={
          <>
            <Typography variant="body2" component="span">
              {booking.formattedDate}
            </Typography>
            <Box component="span" sx={{ mx: 1 }}>•</Box>
            <Typography variant="body2" component="span">
              الهاتف: {booking.patient?.phone || 'غير معروف'}
            </Typography>
          </>
        }
      />
      <ListItemSecondaryAction sx={{ display: 'flex', alignItems: 'center' }}>
        <Chip 
          label={statusLabel}
          color={statusColor}
          size="small"
          sx={{ mr: 2 }}
        />
        
        <Tooltip title="عرض التفاصيل">
          <IconButton 
            edge="end" 
            onClick={() => onViewDetails(booking)}
            color="info"
            sx={{ mr: 1 }}
          >
            <InfoIcon />
          </IconButton>
        </Tooltip>

        {canApproveReject && (
          <>
            <Tooltip title="قبول الحجز">
              <IconButton 
                edge="end" 
                onClick={() => onApprove(booking.id)}
                color="success"
                disabled={actionLoading[booking.id] === 'approve'}
                sx={{ mr: 1 }}
              >
                {actionLoading[booking.id] === 'approve' ? (
                  <CircularProgress size={24} />
                ) : (
                  <CheckIcon />
                )}
              </IconButton>
            </Tooltip>
            <Tooltip title="رفض الحجز">
              <IconButton 
                edge="end" 
                onClick={() => onReject(booking.id)}
                color="error"
                disabled={actionLoading[booking.id] === 'reject'}
              >
                {actionLoading[booking.id] === 'reject' ? (
                  <CircularProgress size={24} />
                ) : (
                  <CloseIcon />
                )}
              </IconButton>
            </Tooltip>
          </>
        )}
        
        {canComplete && (
          <Tooltip title="تمت المعاينة">
            <IconButton 
              edge="end" 
              onClick={() => onComplete(booking.id)}
              color="primary"
              disabled={actionLoading[booking.id] === 'complete'}
            >
              {actionLoading[booking.id] === 'complete' ? (
                <CircularProgress size={24} />
              ) : (
                <DoneAllIcon />
              )}
            </IconButton>
          </Tooltip>
        )}
      </ListItemSecondaryAction>
    </ListItem>
  );
});

const API_BASE_URL = "https://dentist.araby-thanwy.online/api";

const formatBookingDate = (dateString) => {
  try {
    return format(parseISO(dateString), 'dd MMMM yyyy - hh:mm a', { locale: ar });
  } catch (e) {
    console.error("Error formatting date:", e);
    return "تاريخ غير معروف";
  }
};

const bookingsReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true };
    case 'FETCH_SUCCESS':
      return { 
        ...state, 
        loading: false, 
        data: action.payload,
        stats: calculateStats(action.payload)
      };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'UPDATE_STATUS':
      return {
        ...state,
        data: state.data.map(booking => 
          booking.id === action.payload.id 
            ? { ...booking, status: action.payload.status } 
            : booking
        ),
        stats: calculateStats(state.data)
      };
    case 'UPDATE_STATUS_START':
      return {
        ...state,
        actionLoading: { ...state.actionLoading, [action.payload]: true }
      };
    case 'UPDATE_STATUS_END':
      return {
        ...state,
        actionLoading: { ...state.actionLoading, [action.payload]: false }
      };
    default:
      return state;
  }
};

const initialStats = {
  totalBookings: 0,
  approved: 0,
  rejected: 0,
  pending: 0,
  completed: 0
};

const calculateStats = (bookings) => {
  return {
    totalBookings: bookings.length,
    approved: bookings.filter(b => b.status === 'approved').length,
    rejected: bookings.filter(b => b.status === 'rejected').length,
    pending: bookings.filter(b => b.status === 'pending').length,
    completed: bookings.filter(b => b.status === 'completed').length
  };
};

export default function DoctorProfilePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [bookingsState, dispatch] = useReducer(bookingsReducer, {
    data: [],
    loading: false,
    error: null,
    stats: initialStats,
    actionLoading: {}
  });
  const [editUserOpen, setEditUserOpen] = useState(false);
  const [form, setForm] = useState({ 
    name: '', phone: '', address: '', age: '', email: '', specialization: '' 
  });
  const [image, setImage] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');

  const token = localStorage.getItem("token");
  const showAlert = useAlert();

  useEffect(() => {
    if (!user || user.role !== 'doctor') {
      showAlert("ليس لديك صلاحية الوصول إلى هذه الصفحة", "error");
      navigate('/');
    }
  }, [user, navigate, showAlert]);

  const fetchBookings = useCallback(async () => {
    dispatch({ type: 'FETCH_START' });
    try {
      const res = await axios.get(`${API_BASE_URL}/doctor/bookings`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const enhancedBookings = res.data.bookings.map(booking => ({
        ...booking,
        patient: {
          id: booking.user_id,
          name: booking.name || 'غير معروف',
          phone: booking.phone || 'غير معروف'
        },
        status: booking.status || 'pending',
        formattedDate: formatBookingDate(booking.date)
      }));
      
      dispatch({ type: 'FETCH_SUCCESS', payload: enhancedBookings });
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: err });
      showAlert(err.response?.data?.message || "فشل في تحميل الحجوزات", "error");
    }
  }, [token, showAlert]);

  const updateBookingStatus = useCallback(async (id, status) => {
    if (!user || user.role !== 'doctor') {
      showAlert("ليس لديك صلاحية لهذا الإجراء", "error");
      return;
    }

    try {
      dispatch({ type: 'UPDATE_STATUS_START', payload: id });
      
      await axios.put(`${API_BASE_URL}/bookings/${id}/status`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      dispatch({ type: 'UPDATE_STATUS', payload: { id, status } });
      dispatch({ type: 'UPDATE_STATUS_END', payload: id });
      showAlert(`تم تحديث حالة الحجز بنجاح`, "success");
      setNotificationOpen(false);
    } catch (err) {
      dispatch({ type: 'UPDATE_STATUS_END', payload: id });
      showAlert(err.response?.data?.message || "فشل في تحديث الحالة", "error");
    }
  }, [token, showAlert, user]);

  const handleApprove = useCallback((id) => updateBookingStatus(id, 'approved'), [updateBookingStatus]);
  const handleReject = useCallback((id) => updateBookingStatus(id, 'rejected'), [updateBookingStatus]);
  const handleComplete = useCallback((id) => updateBookingStatus(id, 'completed'), [updateBookingStatus]);

  const handleToggleStatus = async () => {
    const newStatus = user.status === 'active' ? 'notActive' : 'active';
    
    try {
      const res = await axios.put(`${API_BASE_URL}/doctor/${user.id}/status`, {
        status: newStatus
      }, {
        headers: { 
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
      
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      showAlert(`تم ${newStatus === 'active' ? 'تفعيل' : 'تعطيل'} الحساب بنجاح`, "success");
    } catch (err) {
      console.error("Failed to update status:", err);
      showAlert(err.response?.data?.message || "فشل في تحديث الحالة", "error");
    }
  };

  const handleUserUpdate = async () => {
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });
    if (image) formData.append("image", image);

    try {
      const res = await axios.post(`${API_BASE_URL}/users/update/${user.id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      showAlert("تم تعديل البيانات بنجاح", "success");
      setEditUserOpen(false);
    } catch (err) {
      console.error("Update error:", err);
      showAlert(err.response?.data?.message || "حدث خطأ أثناء التعديل", "error");
    }
  };

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
    setNotificationOpen(true);
  };

  const handleCloseNotification = () => {
    setNotificationOpen(false);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'approved': return 'success';
      case 'rejected': return 'error';
      case 'completed': return 'primary';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'approved': return 'مقبول';
      case 'rejected': return 'مرفوض';
      case 'completed': return 'مكتمل';
      case 'pending': return 'قيد الانتظار';
      default: return status;
    }
  };

  useEffect(() => {
    fetchBookings();
    if (user) {
      setForm({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
        age: user.age || '',
        email: user.email || '',
        specialization: user.specialization || ''
      });
    }
  }, [token, statusFilter, fetchBookings, user]);

  const filteredBookings = statusFilter === 'all' 
    ? bookingsState.data 
    : bookingsState.data.filter(booking => booking.status === statusFilter);

  const renderUserInfo = () => (
    <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
      <Box display="flex" alignItems="center" mb={3}>
        <Badge
          overlap="circular"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          badgeContent={
            <IconButton 
              size="small" 
              onClick={() => setEditUserOpen(true)}
              sx={{ 
                bgcolor: 'primary.main',
                color: 'white',
                '&:hover': { bgcolor: 'primary.dark' }
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          }
        >
          <Avatar
            src={`${API_BASE_URL.replace('/api', '')}/${user.image}`}
            sx={{ 
              width: 120, 
              height: 120,
              border: '3px solid',
              borderColor: 'primary.main'
            }}
          />
        </Badge>
        <Box sx={{ mr: 3 }}>
          <Typography variant="h4" fontWeight="bold">{user.name}</Typography>
          <Typography 
            variant="subtitle1" 
            color="text.secondary"
            sx={{ display: 'flex', alignItems: 'center' }}
          >
            <MedicalServicesIcon sx={{ mr: 1, fontSize: '1rem' }} />
            {user.specialization || 'طبيب أسنان'}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
            <StarIcon color="warning" />
            <Typography variant="body2" sx={{ ml: 1 }}>4.9/5 (120 تقييم)</Typography>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Box sx={{ mb: 2 }}>
        <Button
          variant="contained"
          color={user.status === 'active' ? 'success' : 'error'}
          fullWidth
          onClick={handleToggleStatus}
          startIcon={user.status === 'active' ? <CheckIcon /> : <CloseIcon />}
          sx={{
            fontWeight: 'bold',
            py: 1.5,
            textTransform: 'none',
            fontSize: '1rem',
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none',
              backgroundColor: user.status === 'active' ? 'success.dark' : 'error.dark'
            }
          }}
        >
          {user.status === 'active' ? 'متاح للعمل' : 'غير متاح للعمل'}
        </Button>
      </Box>

      <List>
        <ListItem>
          <ListItemAvatar>
            <Avatar sx={{ bgcolor: 'secondary.light' }}>
              <EmailIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="البريد الإلكتروني" secondary={user.email} />
        </ListItem>
        
        <ListItem>
          <ListItemAvatar>
            <Avatar sx={{ bgcolor: 'secondary.light' }}>
              <PhoneIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="رقم الهاتف" secondary={user.phone} />
        </ListItem>
        
        <ListItem>
          <ListItemAvatar>
            <Avatar sx={{ bgcolor: 'secondary.light' }}>
              <HomeIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="العنوان" secondary={user.address} />
        </ListItem>
        
        <ListItem>
          <ListItemAvatar>
            <Avatar sx={{ bgcolor: 'secondary.light' }}>
              <CakeIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="العمر" secondary={user.age} />
        </ListItem>
      </List>
    </Paper>
  );

  const renderStats = () => (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard 
          icon={<EventIcon color="primary" />}
          title="إجمالي الحجوزات"
          value={bookingsState.stats.totalBookings}
          color="#2977D5"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard 
          icon={<DoneAllIcon color="success" />}
          title="المقبولة"
          value={bookingsState.stats.approved}
          color="#4CAF50"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard 
          icon={<CancelIcon color="error" />}
          title="المرفوضة"
          value={bookingsState.stats.rejected}
          color="#F44336"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard 
          icon={<AccessTimeIcon color="warning" />}
          title="قيد الانتظار"
          value={bookingsState.stats.pending}
          color="#FFA500"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard 
          icon={<ScheduleIcon color="info" />}
          title="المكتملة"
          value={bookingsState.stats.completed}
          color="#2196F3"
        />
      </Grid>
    </Grid>
  );

  const renderBookings = () => {
    if (bookingsState.loading) {
      return (
        <Box display="flex" justifyContent="center" alignItems="center" sx={{ height: 200 }}>
          <CircularProgress />
          <Typography sx={{ ml: 2 }}>جارٍ تحميل البيانات...</Typography>
        </Box>
      );
    }

    if (filteredBookings.length === 0) {
      return (
        <Box textAlign="center" py={4}>
          <EventIcon sx={{ fontSize: 60, color: 'text.disabled' }} />
          <Typography variant="h6" color="text.secondary">
            لا توجد حجوزات حالياً
          </Typography>
        </Box>
      );
    }

    return (
      <List>
        {filteredBookings.map((booking) => (
          <BookingItem 
            key={booking.id}
            booking={booking}
            onApprove={handleApprove}
            onReject={handleReject}
            onComplete={handleComplete}
            onViewDetails={handleViewDetails}
            actionLoading={bookingsState.actionLoading}
          />
        ))}
      </List>
    );
  };

  const renderBookingDetails = () => {
    if (!selectedBooking) return null;

    return (
      <Dialog open={notificationOpen} onClose={handleCloseNotification} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box display="flex" alignItems="center">
            <PersonIcon color="primary" sx={{ mr: 1 }} />
            <Typography variant="h6">تفاصيل الحجز</Typography>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" gutterBottom>
                <strong>معلومات المريض:</strong>
              </Typography>
              <Typography><strong>الاسم:</strong> {selectedBooking.patient?.name}</Typography>
              <Typography><strong>الهاتف:</strong> {selectedBooking.patient?.phone}</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" gutterBottom>
                <strong>معلومات الحجز:</strong>
              </Typography>
              <Typography><strong>التاريخ:</strong> {selectedBooking.formattedDate}</Typography>
              <Typography>
                <strong>الحالة:</strong> 
                <Chip 
                  label={getStatusLabel(selectedBooking.status)}
                  color={getStatusColor(selectedBooking.status)}
                  size="small"
                  sx={{ ml: 1 }}
                />
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle1" gutterBottom>
                <strong>وصف الحالة:</strong>
              </Typography>
              <Typography>
                {selectedBooking.description || 'لا يوجد وصف مقدم'}
              </Typography>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseNotification}>إغلاق</Button>
          {selectedBooking.status === 'pending' && (
            <>
              <Button 
                variant="contained" 
                color="error"
                startIcon={<CloseIcon />}
                onClick={() => handleReject(selectedBooking.id)}
                disabled={bookingsState.actionLoading[selectedBooking.id]}
              >
                {bookingsState.actionLoading[selectedBooking.id] ? 'جاري الرفض...' : 'رفض الحجز'}
              </Button>
              <Button 
                variant="contained" 
                color="success"
                startIcon={<CheckIcon />}
                onClick={() => handleApprove(selectedBooking.id)}
                disabled={bookingsState.actionLoading[selectedBooking.id]}
              >
                {bookingsState.actionLoading[selectedBooking.id] ? 'جاري القبول...' : 'قبول الحجز'}
              </Button>
            </>
          )}
          {selectedBooking.status === 'approved' && (
            <Button 
              variant="contained" 
              color="primary"
              startIcon={<DoneAllIcon />}
              onClick={() => handleComplete(selectedBooking.id)}
              disabled={bookingsState.actionLoading[selectedBooking.id]}
            >
              {bookingsState.actionLoading[selectedBooking.id] ? 'جاري الإكمال...' : 'تمت المعاينة'}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
        <CustomNavbar />
        
        <Box sx={{ 
          maxWidth: 1200, 
          mx: 'auto', 
          p: { xs: 2, md: 3 },
          pt: { xs: 2, md: 4 }
        }}>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
            {/* الجانب الأيمن - معلومات الطبيب */}
            <Box sx={{ width: { xs: '100%', md: 350 }, flexShrink: 0 }}>
              {renderUserInfo()}
              
              <Paper elevation={0} sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" fontWeight="bold" mb={2}>
                  إحصائيات الحجوزات
                </Typography>
                {renderStats()}
              </Paper>
            </Box>

            {/* الجانب الأيسر - المحتوى الرئيسي */}
            <Box sx={{ flexGrow: 1 }}>
              <Paper elevation={0} sx={{ borderRadius: 2 }}>
                <Tabs 
                  value={tabValue} 
                  onChange={handleTabChange}
                  variant="fullWidth"
                  sx={{
                    '& .MuiTabs-indicator': {
                      height: 4,
                    }
                  }}
                >
                  <Tab label="حجوزات المرضى" icon={<EventIcon />} />
                  <Tab label="الجدول الزمني" icon={<ScheduleIcon />} />
                </Tabs>
                
                <TabPanel value={tabValue} index={0}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Button 
                      variant={statusFilter === 'all' ? 'contained' : 'outlined'}
                      onClick={() => setStatusFilter('all')}
                    >
                      الكل
                    </Button>
                    <Button 
                      variant={statusFilter === 'pending' ? 'contained' : 'outlined'}
                      color="warning"
                      onClick={() => setStatusFilter('pending')}
                    >
                      قيد الانتظار
                    </Button>
                    <Button 
                      variant={statusFilter === 'approved' ? 'contained' : 'outlined'}
                      color="success"
                      onClick={() => setStatusFilter('approved')}
                    >
                      المقبولة
                    </Button>
                    <Button 
                      variant={statusFilter === 'completed' ? 'contained' : 'outlined'}
                      color="primary"
                      onClick={() => setStatusFilter('completed')}
                    >
                      المكتملة
                    </Button>
                  </Box>
                  {renderBookings()}
                </TabPanel>
                
                <TabPanel value={tabValue} index={1}>
                  <Box textAlign="center" py={4}>
                    <ScheduleIcon sx={{ fontSize: 60, color: 'text.disabled' }} />
                    <Typography variant="h6" color="text.secondary">
                      الجدول الزمني سيكون متاحاً قريباً
                    </Typography>
                  </Box>
                </TabPanel>
              </Paper>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* نافذة تعديل بيانات الطبيب */}
      <Dialog open={editUserOpen} onClose={() => setEditUserOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>تعديل بيانات الطبيب</DialogTitle>
        <DialogContent>
          <TextField 
            fullWidth 
            margin="normal" 
            label="الاسم" 
            value={form.name} 
            onChange={(e) => setForm({ ...form, name: e.target.value })} 
          />
          <TextField 
            fullWidth 
            margin="normal" 
            label="رقم الهاتف" 
            value={form.phone} 
            onChange={(e) => setForm({ ...form, phone: e.target.value })} 
          />
          <TextField 
            fullWidth 
            margin="normal" 
            label="العنوان" 
            value={form.address} 
            onChange={(e) => setForm({ ...form, address: e.target.value })} 
          />
          <TextField 
            fullWidth 
            margin="normal" 
            label="السن" 
            value={form.age} 
            onChange={(e) => setForm({ ...form, age: e.target.value })} 
          />
          <TextField 
            fullWidth 
            margin="normal" 
            label="الإيميل" 
            value={form.email} 
            onChange={(e) => setForm({ ...form, email: e.target.value })} 
          />
          <TextField 
            fullWidth 
            margin="normal" 
            label="التخصص" 
            value={form.specialization} 
            onChange={(e) => setForm({ ...form, specialization: e.target.value })} 
          />
          <Button 
            component="label" 
            variant="outlined" 
            fullWidth
            sx={{ mt: 2 }}
            startIcon={<EditIcon />}
          >
            تغيير الصورة
            <input hidden accept="image/*" type="file" onChange={(e) => setImage(e.target.files[0])} />
          </Button>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditUserOpen(false)}>إلغاء</Button>
          <Button variant="contained" onClick={handleUserUpdate}>حفظ التغييرات</Button>
        </DialogActions>
      </Dialog>

      {/* نافذة تفاصيل الحجز */}
      {renderBookingDetails()}
    </ThemeProvider>
  );
}