import { useState, useEffect } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CircularProgress from '@mui/material/CircularProgress';
import { 
  Box, Typography, Button, Dialog, DialogActions, 
  DialogContent, DialogTitle, TextField, 
  Paper, Divider, List, ListItem, ListItemText,
  IconButton, TextareaAutosize, Grid
} from '@mui/material';
import { 
  Print as PrintIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  MedicalServices as MedicalServicesIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  LocalHospital as HospitalIcon,
  AccessTime as TimeIcon,
  Notes as NotesIcon,
  Medication as MedicationIcon,
  ContactPhone as PhoneIcon
} from '@mui/icons-material';
import axios from "axios";
import { useAlert } from '../CreateContext.js/AlertContext';
import CustomNavbar from "../compontets/Navbar";

const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: {
      main: '#1a73e8',
      light: '#e8f0fe',
      dark: '#0d47a1',
    },
    secondary: {
      main: '#44C6E9',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: 'Tajawal, Arial, sans-serif',
    h4: {
      fontWeight: 700,
      color: '#1a237e',
    },
    h6: {
      fontWeight: 600,
    },
    body1: {
      lineHeight: 1.6,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 600,
          padding: '8px 16px',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
          },
        },
      },
    },
  },
});

export default function PrescriptionPage() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [prescription, setPrescription] = useState({
    diagnosis: '',
    medications: [{ name: '', dosage: '', duration: '' }],
    instructions: ''
  });
  const token = localStorage.getItem("token");
  const showAlert = useAlert();

  const fetchPatients = () => {
    setLoading(true);
    axios.get("https://dentist.araby-thanwy.online/api/doctor/bookings", {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": 'application/json'
      }
    })
    .then(res => {
      const patientsData = res.data.bookings.map(booking => ({
        id: booking.user_id,
        name: booking.name || 'غير معروف',
        phone: booking.phone || 'غير معروف',
        bookingId: booking.id,
        date: booking.date
      }));
      setPatients(patientsData);
      setLoading(false);
    })
    .catch(err => {
      console.error("Error fetching patients:", err);
      setPatients([]);
      setLoading(false);
      showAlert("فشل في تحميل قائمة المرضى", "error");
    });
  };

  useEffect(() => {
    fetchPatients();
  }, [token]);

  const handleAddMedication = () => {
    setPrescription({
      ...prescription,
      medications: [...prescription.medications, { name: '', dosage: '', duration: '' }]
    });
  };

  const handleRemoveMedication = (index) => {
    const newMedications = [...prescription.medications];
    newMedications.splice(index, 1);
    setPrescription({
      ...prescription,
      medications: newMedications
    });
  };

  const handleMedicationChange = (index, field, value) => {
    const newMedications = [...prescription.medications];
    newMedications[index][field] = value;
    setPrescription({
      ...prescription,
      medications: newMedications
    });
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    const printContent = document.getElementById('prescription-content').cloneNode(true);
    
    // Remove interactive elements for print
    const buttons = printContent.querySelectorAll('button, .no-print');
    buttons.forEach(el => el.remove());
    
    // Add print-specific styles
    const printStyles = `
      <style>
        @page { size: A4; margin: 15mm; }
        body { 
          font-family: 'Tajawal', sans-serif;
          direction: rtl;
          background: white !important;
          color: #333 !important;
        }
        .prescription-container {
          padding: 20px;
          max-width: 100%;
        }
        .prescription-header {
          background-color: #f0f8ff !important;
          padding: 20px !important;
          border-radius: 8px !important;
          margin-bottom: 24px !important;
          text-align: center;
        }
        .medication-item {
          border-left: 4px solid #1a73e8 !important;
          padding: 12px !important;
          margin-bottom: 12px !important;
          background-color: #f9f9f9 !important;
        }
        .signature-section {
          border-top: 1px dashed #aaa !important;
          padding-top: 24px !important;
          margin-top: 32px !important;
        }
        .patient-info {
          background-color: #f5f5f5 !important;
          padding: 16px !important;
          border-radius: 8px !important;
          margin-bottom: 20px !important;
        }
        .doctor-signature {
          border: 1px dashed #666 !important;
          padding: 16px !important;
          border-radius: 8px !important;
          margin-top: 20px !important;
        }
        h1, h2, h3, h4, h5, h6 {
          color: #1a237e !important;
        }
      </style>
    `;
    
    printWindow.document.write(`
      <html>
        <head>
          <title>روشتة طبية - ${selectedPatient?.name || 'مريض'}</title>
          <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet">
          ${printStyles}
        </head>
        <body>
          <div class="prescription-container">
            ${printContent.innerHTML}
          </div>
          <script>
            setTimeout(function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            }, 200);
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
    setOpenDialog(true);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ 
        backgroundColor: 'background.default', 
        minHeight: '100vh',
        pb: 4
      }}>
        <CustomNavbar />
        
        <Box sx={{ 
          maxWidth: '1200px', 
          mx: 'auto', 
          p: { xs: 2, md: 3 },
          pt: { xs: 2, md: 4 }
        }}>
          <Paper elevation={0} sx={{ 
            p: { xs: 2, md: 3 }, 
            mb: 3,
            borderRadius: 3,
            border: '1px solid rgba(0, 0, 0, 0.05)'
          }}>
            <Box display="flex" alignItems="center" mb={3}>
              <MedicalServicesIcon sx={{ 
                fontSize: 40, 
                mr: 2,
                color: 'primary.main',
                backgroundColor: 'primary.light',
                p: 1,
                borderRadius: '50%'
              }} />
              <Typography variant="h4" fontWeight="bold" color="primary.dark">
                الروشتات الطبية
              </Typography>
            </Box>
            
            <Typography variant="body1" color="text.secondary" mb={3}>
              هنا يمكنك كتابة روشتة طبية للمرضى الذين لديهم حجوزات معك. اختر المريض من القائمة ثم اكتب التفاصيل المطلوبة.
            </Typography>
            
            <Divider sx={{ 
              my: 3, 
              borderColor: 'divider',
              borderWidth: 1
            }} />
            
            <Typography variant="h6" fontWeight="bold" mb={2} color="primary.dark">
              قائمة المرضى
            </Typography>
            
            {loading ? (
              <Box display="flex" justifyContent="center" alignItems="center" sx={{ height: 200 }}>
                <CircularProgress color="primary" size={40} />
                <Typography sx={{ ml: 2 }}>جارٍ تحميل البيانات...</Typography>
              </Box>
            ) : patients.length === 0 ? (
              <Box textAlign="center" py={4}>
                <PersonIcon sx={{ 
                  fontSize: 60, 
                  color: 'text.disabled',
                  backgroundColor: 'action.hover',
                  p: 2,
                  borderRadius: '50%'
                }} />
                <Typography variant="h6" color="text.secondary" mt={2}>
                  لا يوجد مرضى متاحين حالياً
                </Typography>
              </Box>
            ) : (
              <List sx={{ 
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                overflow: 'hidden'
              }}>
                {patients.map((patient) => (
                  <ListItem 
                    key={patient.id} 
                    button 
                    onClick={() => handlePatientSelect(patient)}
                    sx={{
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      transition: 'all 0.2s ease',
                      '&:hover': { 
                        backgroundColor: 'primary.light',
                        '& .MuiTypography-root': {
                          color: 'primary.dark'
                        }
                      },
                      '&:last-child': {
                        borderBottom: 'none'
                      }
                    }}
                  >
                    <ListItemText
                      primary={
                        <Typography fontWeight="bold" sx={{ color: 'inherit' }}>
                          {patient.name}
                        </Typography>
                      }
                      secondary={
                        <Box sx={{ 
                          display: 'flex', 
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          mt: 0.5
                        }}>
                          <Box sx={{ 
                            display: 'flex', 
                            alignItems: 'center',
                            mr: 2
                          }}>
                            <PhoneIcon sx={{ 
                              fontSize: 16, 
                              mr: 0.5,
                              color: 'text.secondary'
                            }} />
                            <Typography variant="body2" color="text.secondary">
                              {patient.phone}
                            </Typography>
                          </Box>
                          <Box sx={{ 
                            display: 'flex', 
                            alignItems: 'center'
                          }}>
                            <CalendarIcon sx={{ 
                              fontSize: 16, 
                              mr: 0.5,
                              color: 'text.secondary'
                            }} />
                            <Typography variant="body2" color="text.secondary">
                              {new Date(patient.date).toLocaleDateString('ar-EG')}
                            </Typography>
                          </Box>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            )}
          </Paper>
        </Box>
      </Box>

      {/* Prescription Dialog */}
      <Dialog 
        open={openDialog} 
        onClose={() => setOpenDialog(false)} 
        fullWidth 
        maxWidth="md"
        PaperProps={{ 
          sx: { 
            minHeight: '80vh',
            borderRadius: 3,
            overflow: 'hidden'
          } 
        }}
      >
        <DialogTitle sx={{ 
          backgroundColor: 'primary.main',
          color: 'white',
          py: 2,
          textAlign: 'center'
        }}>
          <Box display="flex" alignItems="center" justifyContent="center">
            <HospitalIcon sx={{ mr: 1 }} />
            <Typography variant="h6" fontWeight="bold">
              روشتة طبية جديدة
            </Typography>
          </Box>
          {selectedPatient && (
            <Typography variant="body2" sx={{ 
              color: 'primary.light', 
              mt: 0.5,
              textAlign: 'center'
            }}>
              للمريض: {selectedPatient.name} - {selectedPatient.phone}
            </Typography>
          )}
        </DialogTitle>
        <DialogContent dividers sx={{ p: 0 }}>
          <Box id="prescription-content" sx={{ p: { xs: 2, md: 3 } }}>
            {/* Header */}
            <Box className="prescription-header" sx={{ 
              bgcolor: 'primary.light', 
              p: 3, 
              borderRadius: 2,
              mb: 4,
              textAlign: 'center',
              border: '1px solid rgba(26, 115, 232, 0.2)'
            }}>
              <Typography variant="h4" fontWeight="bold" color="primary.dark">
                عيادة أسنان النخبة
              </Typography>
              <Typography variant="subtitle1" color="text.secondary">
                مركز متخصص في طب وتجميل الأسنان
              </Typography>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                mt: 1,
                flexWrap: 'wrap'
              }}>
                <Typography variant="body2" sx={{ 
                  mx: 2,
                  display: 'flex',
                  alignItems: 'center',
                  color: 'text.secondary'
                }}>
                  <TimeIcon fontSize="small" sx={{ mr: 0.5 }} />
                  من 9 صباحاً إلى 9 مساءً
                </Typography>
                <Typography variant="body2" sx={{ 
                  mx: 2,
                  display: 'flex',
                  alignItems: 'center',
                  color: 'text.secondary'
                }}>
                  <CalendarIcon fontSize="small" sx={{ mr: 0.5 }} />
                  جميع أيام الأسبوع
                </Typography>
              </Box>
              <Divider sx={{ 
                my: 2, 
                borderColor: 'primary.main',
                opacity: 0.3
              }} />
              <Typography variant="h5" fontWeight="bold" color="primary.dark">
                روشتة طبية
              </Typography>
            </Box>
            
            {/* Patient Info */}
            <Box className="patient-info" sx={{ 
              mb: 4, 
              p: 3, 
              border: '1px solid #e0e0e0', 
              borderRadius: 2,
              bgcolor: '#fafafa'
            }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    mb: 2,
                    p: 1.5,
                    backgroundColor: 'background.paper',
                    borderRadius: 1,
                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                  }}>
                    <PersonIcon color="primary" sx={{ mr: 1 }} />
                    <Typography variant="body1">
                      <Box component="span" fontWeight="bold">اسم المريض:</Box> {selectedPatient?.name || 'غير معروف'}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    mb: 2,
                    p: 1.5,
                    backgroundColor: 'background.paper',
                    borderRadius: 1,
                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                  }}>
                    <CalendarIcon color="primary" sx={{ mr: 1 }} />
                    <Typography variant="body1">
                      <Box component="span" fontWeight="bold">تاريخ الكشف:</Box> {new Date().toLocaleDateString('ar-EG')}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    mb: 2,
                    p: 1.5,
                    backgroundColor: 'background.paper',
                    borderRadius: 1,
                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                  }}>
                    <MedicalServicesIcon color="primary" sx={{ mr: 1 }} />
                    <Typography variant="body1">
                      <Box component="span" fontWeight="bold">اسم الطبيب:</Box> د. {user?.name}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    mb: 2,
                    p: 1.5,
                    backgroundColor: 'background.paper',
                    borderRadius: 1,
                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                  }}>
                    <HospitalIcon color="primary" sx={{ mr: 1 }} />
                    <Typography variant="body1">
                      <Box component="span" fontWeight="bold">رقم الملف:</Box> {selectedPatient?.id || '---'}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Box>
            
            {/* Diagnosis */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" fontWeight="bold" color="primary.dark" mb={2}>
                <NotesIcon sx={{ verticalAlign: 'middle', mr: 1, color: 'primary.main' }} />
                التشخيص
              </Typography>
              <TextareaAutosize
                minRows={3}
                style={{ 
                  width: '100%', 
                  padding: '12px', 
                  border: '1px solid #ddd', 
                  borderRadius: '8px',
                  fontFamily: 'Tajawal, sans-serif',
                  fontSize: '1rem',
                  lineHeight: '1.5',
                  backgroundColor: '#f9f9f9',
                  resize: 'vertical',
                  minHeight: '100px',
                  outline: 'none',
                  transition: 'border 0.3s',
                  '&:focus': {
                    borderColor: '#1a73e8'
                  }
                }}
                placeholder="أدخل التشخيص هنا..."
                value={prescription.diagnosis}
                onChange={(e) => setPrescription({...prescription, diagnosis: e.target.value})}
              />
            </Box>
            
            {/* Medications */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                mb: 2
              }}>
                <Typography variant="h6" fontWeight="bold" color="primary.dark">
                  <MedicationIcon sx={{ verticalAlign: 'middle', mr: 1, color: 'primary.main' }} />
                  الأدوية والعلاجات
                </Typography>
                <Button 
                  variant="outlined" 
                  startIcon={<AddIcon />}
                  onClick={handleAddMedication}
                  size="small"
                  sx={{ 
                    borderRadius: 2,
                    borderWidth: '1.5px',
                    '&:hover': {
                      borderWidth: '1.5px'
                    }
                  }}
                >
                  إضافة دواء
                </Button>
              </Box>
              
              {prescription.medications.map((med, index) => (
                <Box 
                  key={index} 
                  className="medication-item"
                  sx={{ 
                    mb: 2, 
                    p: 2, 
                    border: '1px solid #e0e0e0', 
                    borderRadius: 2,
                    backgroundColor: index % 2 === 0 ? '#f5f9ff' : 'background.paper',
                    position: 'relative',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                    }
                  }}
                >
                  {prescription.medications.length > 1 && (
                    <IconButton 
                      onClick={() => handleRemoveMedication(index)}
                      color="error"
                      size="small"
                      sx={{ 
                        position: 'absolute',
                        left: 8,
                        top: 8,
                        backgroundColor: 'rgba(244, 67, 54, 0.1)',
                        '&:hover': {
                          backgroundColor: 'rgba(244, 67, 54, 0.2)'
                        }
                      }}
                    >
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                  )}
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={5}>
                      <TextField
                        fullWidth
                        label="اسم الدواء"
                        value={med.name}
                        onChange={(e) => handleMedicationChange(index, 'name', e.target.value)}
                        variant="outlined"
                        size="small"
                        sx={{ 
                          backgroundColor: 'background.paper',
                          '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                              borderColor: '#e0e0e0',
                            },
                            '&:hover fieldset': {
                              borderColor: '#1a73e8',
                            },
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} md={3}>
                      <TextField
                        fullWidth
                        label="الجرعة"
                        value={med.dosage}
                        onChange={(e) => handleMedicationChange(index, 'dosage', e.target.value)}
                        variant="outlined"
                        size="small"
                        sx={{ 
                          backgroundColor: 'background.paper',
                          '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                              borderColor: '#e0e0e0',
                            },
                            '&:hover fieldset': {
                              borderColor: '#1a73e8',
                            },
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} md={3}>
                      <TextField
                        fullWidth
                        label="المدة"
                        value={med.duration}
                        onChange={(e) => handleMedicationChange(index, 'duration', e.target.value)}
                        variant="outlined"
                        size="small"
                        sx={{ 
                          backgroundColor: 'background.paper',
                          '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                              borderColor: '#e0e0e0',
                            },
                            '&:hover fieldset': {
                              borderColor: '#1a73e8',
                            },
                          },
                        }}
                      />
                    </Grid>
                  </Grid>
                </Box>
              ))}
            </Box>
            
            {/* Instructions */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" fontWeight="bold" color="primary.dark" mb={2}>
                <NotesIcon sx={{ verticalAlign: 'middle', mr: 1, color: 'primary.main' }} />
                تعليمات إضافية
              </Typography>
              <TextareaAutosize
                minRows={3}
                style={{ 
                  width: '100%', 
                  padding: '12px', 
                  border: '1px solid #ddd', 
                  borderRadius: '8px',
                  fontFamily: 'Tajawal, sans-serif',
                  fontSize: '1rem',
                  lineHeight: '1.5',
                  backgroundColor: '#f9f9f9',
                  resize: 'vertical',
                  minHeight: '100px',
                  outline: 'none',
                  transition: 'border 0.3s',
                  '&:focus': {
                    borderColor: '#1a73e8'
                  }
                }}
                placeholder="أدخل أي تعليمات إضافية هنا..."
                value={prescription.instructions}
                onChange={(e) => setPrescription({...prescription, instructions: e.target.value})}
              />
            </Box>
            
            {/* Footer */}
            <Box className="signature-section" sx={{ 
              mt: 4, 
              pt: 3, 
              borderTop: '1px dashed #aaa',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <Box sx={{ 
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                mb: 3,
                gap: 2
              }}>
                <Box sx={{ 
                  backgroundColor: '#fff8e1',
                  p: 2,
                  borderRadius: 2,
                  flex: 1,
                  minWidth: '250px'
                }}>
                  <Typography variant="body2" color="text.secondary">
                    <Box component="span" fontWeight="bold">ملاحظة:</Box> هذه الوصفة الطبية صالحة لمدة أسبوعين من تاريخها
                  </Typography>
                </Box>
                <Box sx={{ 
                  backgroundColor: '#e8f5e9',
                  p: 2,
                  borderRadius: 2,
                  flex: 1,
                  minWidth: '250px'
                }}>
                  <Typography variant="body2" color="text.secondary">
                    <Box component="span" fontWeight="bold">مواعيد المتابعة:</Box> حسب الحاجة أو عند ظهور أي مضاعفات
                  </Typography>
                </Box>
              </Box>
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 2
              }}>
                <Box sx={{ 
                  textAlign: 'center', 
                  flex: 1,
                  minWidth: '200px',
                  p: 3,
                  border: '1px dashed #666',
                  borderRadius: 2,
                  backgroundColor: 'background.paper'
                }}>
                  <Typography variant="body1" fontWeight="bold" mb={1}>
                    توقيع الطبيب
                  </Typography>
                  <Box sx={{ 
                    height: '60px', 
                    width: '100%', 
                    borderBottom: '1px solid #000',
                    mx: 'auto',
                    mb: 1
                  }} />
                  <Typography variant="body2">
                    د. {user?.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    ختم العيادة
                  </Typography>
                </Box>
                
                <Box sx={{ 
                  textAlign: 'center', 
                  flex: 1,
                  minWidth: '200px',
                  p: 3,
                  border: '1px dashed #666',
                  borderRadius: 2,
                  backgroundColor: 'background.paper'
                }}>
                  <Typography variant="body1" fontWeight="bold" mb={1}>
                    ختم وتوقيع الصيدلية
                  </Typography>
                  <Box sx={{ 
                    height: '60px', 
                    width: '100%', 
                    borderBottom: '1px solid #000',
                    mx: 'auto',
                    mb: 1
                  }} />
                  <Typography variant="caption" color="text.secondary">
                    تاريخ الصرف: ________________
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ 
          justifyContent: 'space-between', 
          p: 2,
          borderTop: '1px solid #eee',
          backgroundColor: '#f9f9f9'
        }}>
          <Box className="no-print">
            <Button 
              variant="contained" 
              startIcon={<PrintIcon />}
              onClick={handlePrint}
              sx={{ 
                mr: 1,
                px: 3,
                backgroundColor: 'primary.main',
                '&:hover': {
                  backgroundColor: 'primary.dark'
                }
              }}
            >
              طباعة الروشتة
            </Button>
          </Box>
          <Box>
            <Button 
              onClick={() => setOpenDialog(false)} 
              sx={{ 
                mr: 1,
                px: 3,
                color: 'error.main',
                borderColor: 'error.main',
                '&:hover': {
                  backgroundColor: 'rgba(244, 67, 54, 0.04)',
                  borderColor: 'error.main'
                }
              }}
              variant="outlined"
            >
              إغلاق
            </Button>
          </Box>
        </DialogActions>
      </Dialog>
    </ThemeProvider>
  );
}