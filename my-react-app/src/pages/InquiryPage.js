import { useState, useEffect } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { 
  TextField, 
  Button, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper,
  CircularProgress,
  Typography,
  Box
} from '@mui/material';
import { useAlert } from '../CreateContext.js/AlertContext';
import axios from 'axios';
import CustomNavbar from "../compontets/Navbar";
import { useNavigate } from 'react-router-dom';

const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: {
      main: '#2977D5',
    },
  },
});

export default function InquiryPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const showAlert = useAlert();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      showAlert('يجب تسجيل الدخول أولاً', 'error');
      navigate('/login');
      return;
    }

    fetchUserAppointments();
  }, []);

  const fetchUserAppointments = () => {
    setLoading(true);

    axios.get(`https://dentist.araby-thanwy.online/api/user/bookings`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })
    .then(res => {
      const enhancedBookings = res.data.map(booking => ({
        ...booking,
        doctor: {
          id: booking.doctor_id,
          name: booking.doctor?.name || booking.doctor_name,
          specialization: booking.doctor?.specialization || booking.doctor_specified
        },
        canCancel: canCancelBooking(booking)
      }));
      setAppointments(enhancedBookings || []);
    })
    .catch(err => {
      console.error("Error fetching appointments:", err);
      showAlert("فشل في تحميل المواعيد", "error");
    })
    .finally(() => {
      setLoading(false);
    });
  };

  // التحقق من إمكانية إلغاء الموعد
  const canCancelBooking = (booking) => {
    if (booking.status === 'ملغى' || booking.status === 'مكتمل') {
      return false;
    }

    const appointmentDate = new Date(booking.date);
    const now = new Date();
    const hoursDiff = (appointmentDate - now) / (1000 * 60 * 60);

    return hoursDiff > 24; // يمكن الإلغاء قبل 24 ساعة على الأقل
  };

  const handleCancel = (id) => {
    axios.delete(`https://dentist.araby-thanwy.online/api/books/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => {
      fetchUserAppointments();
      showAlert("تم إلغاء الحجز بنجاح", "success");
    })
    .catch(err => {
      console.error("Failed to cancel booking:", err);
      showAlert("فشل في إلغاء الحجز", "error");
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
        <CustomNavbar />
        
        <div style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '40px 20px',
          boxSizing: 'border-box'
        }}>
          <div style={{
            width: '100%',
            maxWidth: '800px',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
            padding: '40px',
            textAlign: 'center',
            border: '1px solid #f1f5f9'
          }}>
            <h1 style={{
              color: '#1e293b',
              margin: '0 0 30px 0',
              fontSize: '28px',
              fontWeight: '700',
              lineHeight: '1.4'
            }}>
              مواعيدي
            </h1>

            {loading ? (
              <Box display="flex" justifyContent="center" alignItems="center" style={{ height: '100px' }}>
                <CircularProgress />
                <Typography style={{ marginRight: '10px' }}>جارٍ تحميل البيانات...</Typography>
              </Box>
            ) : appointments.length > 0 ? (
              <TableContainer component={Paper} style={{ boxShadow: 'none', border: '1px solid #e2e8f0' }}>
                <Table>
                  <TableHead style={{ backgroundColor: '#f8fafc' }}>
                    <TableRow>
                      <TableCell style={{ fontWeight: '600' }}>التاريخ</TableCell>
                      <TableCell style={{ fontWeight: '600' }}>الطبيب</TableCell>
                      <TableCell style={{ fontWeight: '600' }}>التخصص</TableCell>
                      <TableCell style={{ fontWeight: '600' }}>الحالة</TableCell>
                      <TableCell style={{ fontWeight: '600' }}>إجراءات</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {appointments.map((appointment) => (
                      <TableRow key={appointment.id}>
                        <TableCell>
                          {new Date(appointment.date).toLocaleDateString('ar-EG')}
                        </TableCell>
                        <TableCell>{appointment.doctor?.name || 'غير محدد'}</TableCell>
                        <TableCell>{appointment.doctor?.specialization || 'غير محدد'}</TableCell>
                        <TableCell>
                          <span style={{
                            color: appointment.status === 'مكتمل' ? '#10b981' : 
                                  appointment.status === 'ملغى' ? '#ef4444' : '#3b82f6',
                            fontWeight: '500'
                          }}>
                            {appointment.status || 'معلق'}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Button 
                            onClick={() => handleCancel(appointment.id)}
                            color="error"
                            size="small"
                            disabled={!appointment.canCancel}
                          >
                            إلغاء
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Typography variant="h6" color="textSecondary" style={{ textAlign: 'center', padding: '20px' }}>
                لا توجد مواعيد مسجلة
              </Typography>
            )}
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}