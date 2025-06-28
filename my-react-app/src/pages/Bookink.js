import React, { useEffect, useState } from "react";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { TextField, Button, Select, MenuItem, InputLabel, FormControl, CircularProgress } from '@mui/material';
import axios from "axios";
import { useAlert } from '../CreateContext.js/AlertContext';
import { Link, useNavigate } from 'react-router-dom';
import CustomNavbar from "../compontets/Navbar";

const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: {
      main: '#2977D5',
    },
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: '#e0e0e0',
            },
            '&:hover fieldset': {
              borderColor: '#2977D5',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#2977D5',
              borderWidth: '1px',
            },
          },
        },
      },
    },
  },
});

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    description: "",
    doctor_id: "",
    date: "",
    status: "pending"
  });
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const showAlert = useAlert();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://dentist.araby-thanwy.online/api/doctores")
      .then(res => {
        // تصفية الأطباء لاستبعاد غير النشطين (status !== 'active')
        const activeDoctors = res.data.doctores.filter(doctor => doctor.status === 'active');
        setDoctors(activeDoctors);
      })
      .catch(err => {
        console.error("Error fetching doctors:", err);
        showAlert("فشل في تحميل الأطباء", "error");
      });

    const today = new Date();
    const minDate = new Date(today);
    minDate.setDate(today.getDate() + 2);
    setFormData(prev => ({ ...prev, date: minDate.toISOString().split('T')[0] }));
  }, []);

  const handleSubmit = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      showAlert("يجب تسجيل الدخول أولاً", "error");
      navigate('/loginPage');
      return;
    }

    if (!formData.doctor_id) {
      showAlert("يجب اختيار الطبيب", "error");
      return;
    }

    if (!/^\d{11}$/.test(formData.phone)) {
      showAlert("رقم الهاتف يجب أن يكون 11 رقماً", "error");
      return;
    }

    try {
      setLoading(true);
      
      const response = await axios.post("https://dentist.araby-thanwy.online/api/books", 
        { ...formData, status: "pending" },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      showAlert("تم إرسال طلب الحجز بنجاح، في انتظار موافقة الطبيب", "success");
      navigate('/InquiryPage');
      
    } catch (error) {
      console.error("Booking error:", error);
      showAlert(error.response?.data?.message || "حدث خطأ أثناء الحجز", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (e) => {
    const selectedDate = new Date(e.target.value);
    const today = new Date();
    const minDate = new Date(today);
    minDate.setDate(today.getDate() + 2);
    
    if (selectedDate < minDate) {
      showAlert("يجب الحجز قبل الموعد بيومين على الأقل", "error");
      setFormData(prev => ({ ...prev, date: minDate.toISOString().split('T')[0] }));
    } else {
      setFormData(prev => ({ ...prev, date: e.target.value }));
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <div style={{ 
        width: '100%', 
        minHeight: '100vh', 
        backgroundColor: '#f8fafc' 
      }}>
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
            maxWidth: '450px',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
            padding: '40px',
            textAlign: 'center',
            border: '1px solid #f1f5f9'
          }}>
            {/* شعار العيادة */}
            <div style={{
              marginBottom: '30px',
              display: 'flex',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                backgroundColor: '#2977D5',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '24px',
                fontWeight: 'bold'
              }}>
                ن
              </div>
            </div>

            <h1 style={{
              color: '#1e293b',
              margin: '0 0 30px 0',
              fontSize: '28px',
              fontWeight: '700',
              lineHeight: '1.4'
            }}>
              حجز موعد جديد
            </h1>

            <p style={{
              color: '#64748b',
              marginBottom: '30px',
              fontSize: '15px',
              lineHeight: '1.6'
            }}>
              املأ النموذج لحجز موعد مع طبيبنا المختص
            </p>

            <div style={{ marginBottom: '20px', textAlign: 'right' }}>
              <TextField
                label="اسم المريض"
                name="name"
                value={formData.name}
                onChange={handleChange}
                fullWidth
                InputProps={{
                  style: {
                    height: '50px',
                    fontSize: '15px',
                  },
                }}
                InputLabelProps={{
                  style: {
                    fontSize: '15px',
                    color: '#64748b',
                    transformOrigin: 'right'
                  },
                  shrink: true
                }}
              />
            </div>

            <div style={{ marginBottom: '20px', textAlign: 'right' }}>
              <TextField
                label="رقم الهاتف"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                fullWidth
                InputProps={{
                  style: {
                    height: '50px',
                    fontSize: '15px',
                  },
                }}
                InputLabelProps={{
                  style: {
                    fontSize: '15px',
                    color: '#64748b',
                    transformOrigin: 'right'
                  },
                  shrink: true
                }}
              />
            </div>

            <div style={{ marginBottom: '20px', textAlign: 'right' }}>
              <TextField
                label="العنوان"
                name="address"
                value={formData.address}
                onChange={handleChange}
                fullWidth
                InputProps={{
                  style: {
                    height: '50px',
                    fontSize: '15px',
                  },
                }}
                InputLabelProps={{
                  style: {
                    fontSize: '15px',
                    color: '#64748b',
                    transformOrigin: 'right'
                  },
                  shrink: true
                }}
              />
            </div>

            <div style={{ marginBottom: '20px', textAlign: 'right' }}>
              <TextField
                label="وصف الحالة"
                name="description"
                value={formData.description}
                onChange={handleChange}
                fullWidth
                multiline
                rows={3}
                InputProps={{
                  style: {
                    fontSize: '15px',
                  },
                }}
                InputLabelProps={{
                  style: {
                    fontSize: '15px',
                    color: '#64748b',
                    transformOrigin: 'right'
                  },
                  shrink: true
                }}
              />
            </div>

            <div style={{ marginBottom: '20px', textAlign: 'right' }}>
              <TextField
                label="تاريخ الموعد"
                type="date"
                name="date"
                value={formData.date}
                onChange={handleDateChange}
                fullWidth
                InputProps={{ 
                  style: {
                    height: '50px',
                    fontSize: '15px',
                  },
                  inputProps: { min: formData.date }
                }}
                InputLabelProps={{
                  style: {
                    fontSize: '15px',
                    color: '#64748b',
                    transformOrigin: 'right'
                  },
                  shrink: true
                }}
              />
            </div>

            <div style={{ marginBottom: '25px', textAlign: 'right' }}>
              <FormControl fullWidth>
                <InputLabel style={{
                  fontSize: '15px',
                  color: '#64748b',
                  transformOrigin: 'right'
                }}>اختر الطبيب</InputLabel>
                <Select
                  name="doctor_id"
                  value={formData.doctor_id}
                  onChange={handleChange}
                  style={{ 
                    height: '50px',
                    textAlign: 'right',
                    fontSize: '15px'
                  }}
                  MenuProps={{
                    PaperProps: {
                      style: {
                        maxHeight: 300
                      }
                    }
                  }}
                >
                  {doctors.length > 0 ? (
                    doctors.map(doctor => (
                      <MenuItem 
                        key={doctor.id} 
                        value={doctor.id}
                        style={{ fontSize: '15px' }}
                      >
                        {doctor.name} - {doctor.specialization}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled style={{ fontSize: '15px' }}>
                      لا يوجد أطباء متاحين حالياً
                    </MenuItem>
                  )}
                </Select>
              </FormControl>
            </div>

            <Button
              onClick={handleSubmit}
              variant="contained"
              fullWidth
              disabled={loading || doctors.length === 0}
              style={{
                backgroundColor: '#2977D5',
                color: '#ffffff',
                padding: '14px',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: '600',
                boxShadow: 'none',
                textTransform: 'none',
                height: '50px',
                marginBottom: '20px'
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'إرسال طلب الحجز'}
            </Button>

            <p style={{ 
              textAlign: 'center', 
              color: '#64748b',
              fontSize: '15px',
              margin: '0'
            }}>
              سيتم مراجعة طلبك من قبل الطبيب وإعلامك بالنتيجة
            </p>
          </div>
        </div>

        {/* قسم تواصل معنا */}
        <div style={{
          backgroundColor: '#ffffff',
          padding: '40px 20px',
          textAlign: 'center',
          borderTop: '1px solid #f1f5f9'
        }}>
          <h2 style={{
            color: '#1e293b',
            fontSize: '24px',
            fontWeight: '700',
            marginBottom: '20px'
          }}>
            تواصل معنا
          </h2>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            maxWidth: '500px',
            margin: '0 auto'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#2977D5" style={{ marginLeft: '10px' }}>
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <span style={{ color: '#64748b', fontSize: '16px' }}>info@araby-thanwy.online</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#2977D5" style={{ marginLeft: '10px' }}>
                <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
              </svg>
              <span style={{ color: '#64748b', fontSize: '16px' }}>+20 123 456 7890</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#2977D5" style={{ marginLeft: '10px' }}>
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <span style={{ color: '#64748b', fontSize: '16px' }}>123 شارع النخبة، القاهرة، مصر</span>
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}   