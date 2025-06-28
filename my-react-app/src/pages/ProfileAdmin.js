import { useState, useEffect } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { 
  Box, Typography, CircularProgress, Button, Dialog, DialogActions, 
  DialogContent, DialogTitle, TextField, Avatar, Tabs, Tab, Paper,
  Badge, IconButton, Divider, List, ListItem, ListItemAvatar, 
  ListItemText, ListItemSecondaryAction, Chip
} from '@mui/material';
import { 
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Home as HomeIcon,
  Cake as CakeIcon,
  AdminPanelSettings as AdminIcon,
  MedicalServices as MedicalServicesIcon,
  Group as GroupIcon,
  EventAvailable as EventIcon,
  PersonAdd as PersonAddIcon
} from '@mui/icons-material';
import axios from "axios";
import { useAlert } from '../CreateContext.js/AlertContext';
import CustomNavbar from "../compontets/Navbar";

const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: {
      main: '#2977D5',
    },
    secondary: {
      main: '#44C6E9',
    },
    error: {
      main: '#f44336',
    },
    warning: {
      main: '#ff9800',
    },
    success: {
      main: '#4caf50',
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

export default function AdminProfilePage() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [doctors, setDoctors] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editUserOpen, setEditUserOpen] = useState(false);
  const [addDoctorOpen, setAddDoctorOpen] = useState(false);
  const [form, setForm] = useState({ 
    name: '', phone: '', address: '', age: '', email: '' 
  });
  const [doctorForm, setDoctorForm] = useState({
    name: '', email: '', phone: '', specialization: '', password: ''
  });
  const [image, setImage] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [stats, setStats] = useState({
    totalDoctors: 0,
    activeDoctors: 0,
    totalUsers: 0,
    recentUsers: 0
  });

  const token = localStorage.getItem("token");
  const showAlert = useAlert();

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch doctors data
      const doctorsRes = await axios.get("https://dentist.araby-thanwy.online/api/doctores", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": 'application/json'
        }
      });
      
      // Fetch users data (if you have an endpoint for this)
      const usersRes = await axios.get("https://dentist.araby-thanwy.online/api/users", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": 'application/json'
        }
      });

      setDoctors(doctorsRes.data.doctores || []);
      setUsers(usersRes.data.users || []);
      
      // Update stats
      setStats({
        totalDoctors: doctorsRes.data.doctores.length,
        activeDoctors: doctorsRes.data.doctores.filter(d => d.status === 'active').length,
        totalUsers: usersRes.data.users.length,
        recentUsers: usersRes.data.users.filter(u => {
          const userDate = new Date(u.created_at);
          const now = new Date();
          return (now - userDate) < (30 * 24 * 60 * 60 * 1000); // Last 30 days
        }).length
      });
      
      setLoading(false);
    } catch (err) {
      console.error("Error fetching data:", err);
      showAlert("فشل في تحميل البيانات", "error");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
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

  const handleDeleteDoctor = async (id) => {
    try {
      await axios.delete(`https://dentist.araby-thanwy.online/api/user/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": 'application/json'
        }
      });
      
      setDoctors(doctors.filter(doctor => doctor.id !== id));
      showAlert("تم حذف الطبيب بنجاح", "success");
    } catch (err) {
      console.error("Error deleting doctor:", err);
      showAlert("فشل في حذف الطبيب", "error");
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await axios.delete(`https://dentist.araby-thanwy.online/api/user/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": 'application/json'
        }
      });
      
      setUsers(users.filter(user => user.id !== id));
      showAlert("تم حذف المستخدم بنجاح", "success");
    } catch (err) {
      console.error("Error deleting user:", err);
      showAlert("فشل في حذف المستخدم", "error");
    }
  };

  const handleUserUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("phone", form.phone);
      formData.append("address", form.address);
      formData.append("age", form.age);
      formData.append("email", form.email);
      if (image) formData.append("image", image);

      const res = await axios.post(`https://dentist.araby-thanwy.online/api/users/update/${user.id}`, formData, {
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
      console.error("Error updating user:", err);
      showAlert("حدث خطأ أثناء تعديل البيانات", "error");
    }
  };

  const handleAddDoctor = async () => {
    try {
      await axios.post("https://dentist.araby-thanwy.online/api/register/doctor", doctorForm, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": 'application/json'
        }
      });
      
      showAlert("تم إضافة الطبيب بنجاح", "success");
      setAddDoctorOpen(false);
      fetchData(); // Refresh data
    } catch (err) {
      console.error("Error adding doctor:", err);
      showAlert("فشل في إضافة الطبيب", "error");
    }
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
            <AdminIcon sx={{ mr: 1, fontSize: '1rem' }} />
            مدير النظام
          </Typography>
          <Chip 
            label="صلاحيات كاملة" 
            color="success" 
            size="small" 
            sx={{ mt: 1 }} 
          />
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
        icon={<MedicalServicesIcon color="primary" />}
        title="إجمالي الأطباء"
        value={stats.totalDoctors}
        color="#2977D5"
      />
      <StatCard 
        icon={<MedicalServicesIcon color="success" />}
        title="أطباء نشطين"
        value={stats.activeDoctors}
        color="#10B981"
      />
      <StatCard 
        icon={<GroupIcon color="primary" />}
        title="إجمالي المستخدمين"
        value={stats.totalUsers}
        color="#6D28D9"
      />
      <StatCard 
        icon={<GroupIcon color="warning" />}
        title="مستخدمين جدد"
        value={stats.recentUsers}
        color="#F59E0B"
      />
    </Box>
  );

  const renderDoctorsTab = () => {
    if (loading) {
      return (
        <Box display="flex" justifyContent="center" alignItems="center" sx={{ height: 200 }}>
          <CircularProgress />
          <Typography sx={{ ml: 2 }}>جارٍ تحميل البيانات...</Typography>
        </Box>
      );
    }

    if (doctors.length === 0) {
      return (
        <Box textAlign="center" py={4}>
          <MedicalServicesIcon sx={{ fontSize: 60, color: 'text.disabled' }} />
          <Typography variant="h6" color="text.secondary">
            لا توجد أطباء مسجلين
          </Typography>
          <Button 
            variant="contained" 
            sx={{ mt: 2 }}
            onClick={() => setAddDoctorOpen(true)}
            startIcon={<PersonAddIcon />}
          >
            إضافة طبيب جديد
          </Button>
        </Box>
      );
    }

    return (
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
          <Button 
            variant="contained" 
            onClick={() => setAddDoctorOpen(true)}
            startIcon={<PersonAddIcon />}
          >
            إضافة طبيب جديد
          </Button>
        </Box>
        
        <List>
          {doctors.map((doctor) => (
            <DoctorItem 
              key={doctor.id}
              doctor={doctor}
              onDelete={handleDeleteDoctor}
            />
          ))}
        </List>
      </Box>
    );
  };

  const renderUsersTab = () => {
    if (loading) {
      return (
        <Box display="flex" justifyContent="center" alignItems="center" sx={{ height: 200 }}>
          <CircularProgress />
          <Typography sx={{ ml: 2 }}>جارٍ تحميل البيانات...</Typography>
        </Box>
      );
    }

    if (users.length === 0) {
      return (
        <Box textAlign="center" py={4}>
          <GroupIcon sx={{ fontSize: 60, color: 'text.disabled' }} />
          <Typography variant="h6" color="text.secondary">
            لا توجد مستخدمين مسجلين
          </Typography>
        </Box>
      );
    }

    return (
      <List>
        {users.map((user) => (
          <UserItem 
            key={user.id}
            user={user}
            onDelete={handleDeleteUser}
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
            {/* الجانب الأيمن - معلومات الأدمن */}
            <Box sx={{ width: { xs: '100%', md: 350 }, flexShrink: 0 }}>
              {renderUserInfo()}
              
              <Paper elevation={0} sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" fontWeight="bold" mb={2}>
                  إحصائيات النظام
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
                  <Tab label="إدارة الأطباء" icon={<MedicalServicesIcon />} />
                  <Tab label="إدارة المستخدمين" icon={<GroupIcon />} />
                  <Tab label="إحصائيات الحجوزات" icon={<EventIcon />} />
                </Tabs>
                
                <TabPanel value={tabValue} index={0}>
                  {renderDoctorsTab()}
                </TabPanel>
                
                <TabPanel value={tabValue} index={1}>
                  {renderUsersTab()}
                </TabPanel>
                
                <TabPanel value={tabValue} index={2}>
                  <Box textAlign="center" py={4}>
                    <EventIcon sx={{ fontSize: 60, color: 'text.disabled' }} />
                    <Typography variant="h6" color="text.secondary">
                      إحصائيات الحجوزات ستصبح متاحة قريباً
                    </Typography>
                  </Box>
                </TabPanel>
              </Paper>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Edit Admin Dialog */}
      <Dialog open={editUserOpen} onClose={() => setEditUserOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>تعديل بيانات المدير</DialogTitle>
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

      {/* Add Doctor Dialog */}
      <Dialog open={addDoctorOpen} onClose={() => setAddDoctorOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>إضافة طبيب جديد</DialogTitle>
        <DialogContent>
          <TextField 
            fullWidth 
            margin="normal" 
            label="اسم الطبيب" 
            value={doctorForm.name} 
            onChange={(e) => setDoctorForm({ ...doctorForm, name: e.target.value })} 
          />
          <TextField 
            fullWidth 
            margin="normal" 
            label="البريد الإلكتروني" 
            type="email"
            value={doctorForm.email} 
            onChange={(e) => setDoctorForm({ ...doctorForm, email: e.target.value })} 
          />
          <TextField 
            fullWidth 
            margin="normal" 
            label="رقم الهاتف" 
            value={doctorForm.phone} 
            onChange={(e) => setDoctorForm({ ...doctorForm, phone: e.target.value })} 
          />
          <TextField 
            fullWidth 
            margin="normal" 
            label="التخصص" 
            value={doctorForm.specialization} 
            onChange={(e) => setDoctorForm({ ...doctorForm, specialization: e.target.value })} 
          />
          <TextField 
            fullWidth 
            margin="normal" 
            label="كلمة المرور" 
            type="password"
            value={doctorForm.password} 
            onChange={(e) => setDoctorForm({ ...doctorForm, password: e.target.value })} 
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddDoctorOpen(false)}>إلغاء</Button>
          <Button variant="contained" onClick={handleAddDoctor}>إضافة طبيب</Button>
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

function DoctorItem({ doctor, onDelete }) {
  return (
    <ListItem 
      sx={{ 
        borderBottom: '1px solid',
        borderColor: 'divider',
        '&:hover': { bgcolor: 'action.hover' }
      }}
    >
      <ListItemAvatar>
        <Avatar src={`https://dentist.araby-thanwy.online/${doctor.image}`}>
          <MedicalServicesIcon />
        </Avatar>
      </ListItemAvatar>
      <ListItemText
        primary={
          <Typography fontWeight="bold">
            د. {doctor.name}
          </Typography>
        }
        secondary={
          <>
            <Typography variant="body2" component="span">
              {doctor.specialization}
            </Typography>
            <Box component="span" sx={{ mx: 1 }}>•</Box>
            <Typography variant="body2" component="span">
              {doctor.email}
            </Typography>
            <Box component="span" sx={{ mx: 1 }}>•</Box>
            <Typography variant="body2" component="span">
              {doctor.phone}
            </Typography>
          </>
        }
      />
      <ListItemSecondaryAction>
        <IconButton 
          edge="end" 
          onClick={() => onDelete(doctor.id)}
          color="error"
        >
          <DeleteIcon />
        </IconButton>
      </ListItemSecondaryAction>
    </ListItem>
  );
}

function UserItem({ user, onDelete }) {
  return (
    <ListItem 
      sx={{ 
        borderBottom: '1px solid',
        borderColor: 'divider',
        '&:hover': { bgcolor: 'action.hover' }
      }}
    >
      <ListItemAvatar>
        <Avatar src={`https://dentist.araby-thanwy.online/${user.image}`}>
          <PersonIcon />
        </Avatar>
      </ListItemAvatar>
      <ListItemText
        primary={
          <Typography fontWeight="bold">
            {user.name}
          </Typography>
        }
        secondary={
          <>
            <Typography variant="body2" component="span">
              {user.email}
            </Typography>
            <Box component="span" sx={{ mx: 1 }}>•</Box>
            <Typography variant="body2" component="span">
              {user.phone}
            </Typography>
            <Box component="span" sx={{ mx: 1 }}>•</Box>
            <Typography variant="body2" component="span">
              {user.role === 'user' ? 'مستخدم' : 'طبيب'}
            </Typography>
          </>
        }
      />
      <ListItemSecondaryAction>
        <IconButton 
          edge="end" 
          onClick={() => onDelete(user.id)}
          color="error"
        >
          <DeleteIcon />
        </IconButton>
      </ListItemSecondaryAction>
    </ListItem>
  );
}