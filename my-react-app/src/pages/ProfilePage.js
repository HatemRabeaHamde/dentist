import { useState, useEffect } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { 
  Box, Typography, CircularProgress, Button, Dialog, DialogActions, 
  DialogContent, DialogTitle, TextField, Avatar, Tabs, Tab, Paper,
  Badge, IconButton, Divider, List, ListItem, ListItemAvatar, 
  ListItemText, ListItemSecondaryAction
} from '@mui/material';
import { 
  Edit as EditIcon,
  Event as EventIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Home as HomeIcon,
  Cake as CakeIcon,
  MedicalServices as MedicalServicesIcon,
  History as HistoryIcon
} from '@mui/icons-material';
import axios from "axios";
import { useAlert } from '../CreateContext.js/AlertContext';
import CustomNavbar from "../compontets/Navbar";
import EditBook from "../compontets/EditBook";

const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: {
      main: '#2977D5',
    },
    secondary: {
      main: '#44C6E9',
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

export default function EnhancedProfilePage() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [editUserOpen, setEditUserOpen] = useState(false);
  const [form, setForm] = useState({ 
    name: '', phone: '', address: '', age: '', email: '' 
  });
  const [image, setImage] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [stats, setStats] = useState({
    totalBookings: 0,
    completed: 0,
    pending: 0,
    approved: 0
  });

  const token = localStorage.getItem("token");
  const showAlert = useAlert();

  const fetchBookings = () => {
    setLoading(true);
    axios.get("https://dentist.araby-thanwy.online/api/user/bookings", {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": 'application/json'
      }
    })
    .then(res => {
      const enhancedBookings = res.data.map(booking => ({
        ...booking,
        doctor: {
          id: booking.doctor_id,
          name: booking.doctor?.name || booking.doctor_name,
          specialization: booking.doctor?.specialization || booking.doctor_specified
        }
      }));
      
      setBookings(enhancedBookings || []);
      
      // حساب الإحصائيات
      const stats = {
        totalBookings: enhancedBookings.length,
        completed: enhancedBookings.filter(b => 
          b.status === 'completed' || b.status === 'مكتمل'
        ).length,
        pending: enhancedBookings.filter(b => 
          b.status === 'pending' || b.status === 'قيد الانتظار' || b.status === 'معلق'
        ).length,
        approved: enhancedBookings.filter(b => 
          b.status === 'approved' || b.status === 'موافق عليه'
        ).length
      };
      
      setStats(stats);
      setLoading(false);
    })
    .catch(err => {
      console.error("Error fetching bookings:", err);
      setBookings([]);
      setLoading(false);
      showAlert("فشل في تحميل الحجوزات", "error");
    });
  };

  const handleEdit = (booking) => {
    setSelectedBooking(booking);
    setEditOpen(true);
  };

  useEffect(() => {
    fetchBookings();
    if (user) {
      setForm({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
        age: user.age || '',
        email: user.email || ''
      });
    }
  }, [token]);

  const handleUserUpdate = () => {
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("phone", form.phone);
    formData.append("address", form.address);
    formData.append("age", form.age);
    formData.append("email", form.email);
    if (image) formData.append("image", image);

    axios.post(`https://dentist.araby-thanwy.online/api/users/update/${user.id}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      }
    })
    .then(res => {
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      showAlert("تم تعديل البيانات بنجاح", "success");
      setEditUserOpen(false);
    })
    .catch(() => {
      showAlert("حدث خطأ أثناء تعديل البيانات", "error");
    });
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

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
            src={`https://dentist.araby-thanwy.online/${user.image}`}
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
            {user.role === "user" ? "مريض" : "طبيب"} في عيادة أسنان النخبة
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 2 }} />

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
    <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
      <StatCard 
        icon={<EventIcon color="primary" />}
        title="إجمالي الحجوزات"
        value={stats.totalBookings}
        color="#2977D5"
      />
      <StatCard 
        icon={<EventIcon color="success" />}
        title="المكتملة"
        value={stats.completed}
        color="#10B981"
      />
      <StatCard 
        icon={<EventIcon color="warning" />}
        title="قيد الانتظار"
        value={stats.pending}
        color="#F59E0B"
      />
      <StatCard 
        icon={<EventIcon color="info" />}
        title="موافق عليها"
        value={stats.approved}
        color="#3B82F6"
      />
    </Box>
  );

  const renderBookings = () => {
    if (loading) {
      return (
        <Box display="flex" justifyContent="center" alignItems="center" sx={{ height: 200 }}>
          <CircularProgress />
          <Typography sx={{ ml: 2 }}>جارٍ تحميل البيانات...</Typography>
        </Box>
      );
    }

    if (bookings.length === 0) {
      return (
        <Box textAlign="center" py={4}>
          <EventIcon sx={{ fontSize: 60, color: 'text.disabled' }} />
          <Typography variant="h6" color="text.secondary">
            لا توجد حجوزات حالياً
          </Typography>
          <Button 
            variant="contained" 
            sx={{ mt: 2 }}
            onClick={() => window.location.href = '/booking'}
          >
            حجز موعد جديد
          </Button>
        </Box>
      );
    }

    return (
      <List>
        {bookings.map((booking) => (
          <BookingItem 
            key={booking.id}
            booking={booking}
            onEdit={handleEdit}
          />
        ))}
      </List>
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
            {/* الجانب الأيمن - معلومات المستخدم */}
            <Box sx={{ width: { xs: '100%', md: 350 }, flexShrink: 0 }}>
              {renderUserInfo()}
              
              <Paper elevation={0} sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" fontWeight="bold" mb={2}>
                  الإحصائيات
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
                  <Tab label="حجوزاتي" icon={<EventIcon />} />
                  <Tab label="السجل الطبي" icon={<HistoryIcon />} />
                </Tabs>
                
                <TabPanel value={tabValue} index={0}>
                  {renderBookings()}
                </TabPanel>
                
                <TabPanel value={tabValue} index={1}>
                  <Box textAlign="center" py={4}>
                    <MedicalServicesIcon sx={{ fontSize: 60, color: 'text.disabled' }} />
                    <Typography variant="h6" color="text.secondary">
                      السجل الطبي سيكون متاحاً قريباً
                    </Typography>
                  </Box>
                </TabPanel>
              </Paper>
            </Box>
          </Box>
        </Box>
      </Box>

      {selectedBooking && (
        <EditBook
          open={editOpen}
          booking={selectedBooking}
          handleClose={() => setEditOpen(false)}
          onUpdated={fetchBookings}
          token={token}
        />
      )}

      <Dialog open={editUserOpen} onClose={() => setEditUserOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>تعديل بيانات المستخدم</DialogTitle>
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
    </ThemeProvider>
  );
}

// مكونات مساعدة
function StatCard({ icon, title, value, color }) {
  return (
    <Paper sx={{ 
      p: 2, 
      flexGrow: 1, 
      minWidth: 120,
      borderLeft: `4px solid ${color}`,
      borderRadius: 1
    }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        {icon}
        <Typography variant="body2" sx={{ ml: 1 }}>{title}</Typography>
      </Box>
      <Typography variant="h5" fontWeight="bold">{value}</Typography>
    </Paper>
  );
}

function BookingItem({ booking, onEdit }) {
  const statusColor = booking.status === 'مكتمل' ? 'success' : 
                     booking.status === 'ملغى' ? 'error' : 
                     booking.status === 'موافق عليه' || booking.status === 'approved' ? 'info' : 'warning';
  
  const canEdit = booking.status?.toLowerCase() === 'pending' || 
                 booking.status === 'قيد الانتظار' || 
                 booking.status === 'معلق';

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
          <EventIcon />
        </Avatar>
      </ListItemAvatar>
      <ListItemText
        primary={
          <Typography fontWeight="bold">
            مع {booking.doctor?.name || 'غير محدد'} - {booking.doctor?.specialization || 'بدون تخصص'}
          </Typography>
        }
        secondary={
          <>
            <Typography variant="body2" component="span">
              {new Date(booking.date).toLocaleDateString('ar-EG', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </Typography>
            <Box component="span" sx={{ mx: 1 }}>•</Box>
            <Typography 
              variant="body2" 
              component="span" 
              color={`${statusColor}.main`}
              fontWeight="bold"
            >
              {booking.status || 'معلق'}
            </Typography>
          </>
        }
      />
      {canEdit && (
        <ListItemSecondaryAction>
          <IconButton 
            edge="end" 
            onClick={() => onEdit(booking)}
            color="primary"
          >
            <EditIcon />
          </IconButton>
        </ListItemSecondaryAction>
      )}
    </ListItem>
  );
}