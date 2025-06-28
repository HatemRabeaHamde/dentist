import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAlert } from '../CreateContext.js/AlertContext';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// استخدام نفس الثيم المخصص لضمان الاتساق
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

export default function RegisterPage() {
  const navigate = useNavigate();
  const showAlert = useAlert();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    passwordConfirmation: '',
    phone: '',
  });

  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    // التحقق من الحقول المطلوبة
    if (!form.name) return showAlert("من فضلك ادخل اسمك", "error");
    if (!form.email) return showAlert("من فضلك ادخل البريد الالكتروني", "error");
    if (!form.password) return showAlert("من فضلك ادخل كلمة المرور", "error");
    if (!form.passwordConfirmation) return showAlert("من فضلك ادخل تأكيد كلمة المرور", "error");
    if (form.password !== form.passwordConfirmation) {
      return showAlert("كلمة المرور وتأكيدها غير متطابقين", "error");
    }
    
    // التحقق من رقم الهاتف
    if (!form.phone || form.phone.length !== 11) {
      return showAlert("رقم الهاتف يجب أن يكون 11 رقمًا", "error");
    }

    // التحقق من قوة كلمة المرور
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(form.password)) {
      if (!/[a-z]/.test(form.password)) {
        return showAlert("يجب أن تحتوي كلمة المرور على حرف صغير", "error");
      }
      if (!/[A-Z]/.test(form.password)) {
        return showAlert("يجب أن تحتوي كلمة المرور على حرف كبير", "error");
      }
      if (!/\d/.test(form.password)) {
        return showAlert("يجب أن تحتوي كلمة المرور على رقم", "error");
      }
      if (form.password.length < 8) {
        return showAlert("يجب أن تكون كلمة المرور أكثر من 8 أحرف", "error");
      }
    }

    setLoading(true);
    
    try {
      const params = {
        name: form.name,
        email: form.email,
        password: form.password,
        password_confirmation: form.passwordConfirmation,
        phone: form.phone,
        role: 'user',
        status:'notActive'
      };

      await axios.post("https://dentist.araby-thanwy.online/api/register", params, {
        headers: { "Content-Type": "application/json" }
      });

      showAlert("تم إنشاء الحساب بنجاح", "success");
      navigate("/loginPage");
    } catch (error) {
      const msg = error.response?.data?.message || "حدث خطأ أثناء محاولة التسجيل";
      showAlert("فشل التسجيل: " + msg, "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <div style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        boxSizing: 'border-box',
        backgroundColor: '#f8fafc',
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
            انضم إلى عيادة أسنان النخبة
          </h1>

          <p style={{
            color: '#64748b',
            marginBottom: '30px',
            fontSize: '15px',
            lineHeight: '1.6'
          }}>
            أنشئ حسابك للوصول إلى جميع خدماتنا
          </p>

          {/* حقل الاسم */}
          <div style={{ marginBottom: '20px', textAlign: 'right' }}>
            <TextField
              label="الاسم الكامل"
              variant="outlined"
              fullWidth
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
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

          {/* حقل البريد الإلكتروني */}
          <div style={{ marginBottom: '20px', textAlign: 'right' }}>
            <TextField
              label="البريد الإلكتروني"
              type="email"
              variant="outlined"
              fullWidth
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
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

          {/* حقل رقم الهاتف */}
          <div style={{ marginBottom: '20px', textAlign: 'right' }}>
            <TextField
              label="رقم الهاتف"
              type="tel"
              variant="outlined"
              fullWidth
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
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

          {/* حقل كلمة المرور */}
          <div style={{ marginBottom: '20px', textAlign: 'right' }}>
            <TextField
              label="كلمة المرور"
              type="password"
              variant="outlined"
              fullWidth
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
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

          {/* حقل تأكيد كلمة المرور */}
          <div style={{ marginBottom: '25px', textAlign: 'right' }}>
            <TextField
              label="تأكيد كلمة المرور"
              type="password"
              variant="outlined"
              fullWidth
              value={form.passwordConfirmation}
              onChange={(e) => setForm({ ...form, passwordConfirmation: e.target.value })}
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

          <div style={{
            textAlign: 'left',
            marginBottom: '25px'
          }}>
            <p style={{
              color: '#64748b',
              fontSize: '13px',
              lineHeight: '1.5',
              margin: '0'
            }}>
              بالضغط على "إنشاء حساب" فإنك توافق على 
              <Link to="/terms" style={{
                textDecoration: 'none',
                color: '#2977D5',
                marginRight: '5px'
              }}>شروط الخدمة </Link>
              و
              <Link to="/privacy" style={{
                textDecoration: 'none',
                color: '#2977D5',
                marginRight: '5px',
                marginLeft: '5px'
              }}>سياسة الخصوصية </Link>
              الخاصة بنا
            </p>
          </div>

          <Button
            onClick={handleRegister}
            variant="contained"
            fullWidth
            disabled={loading}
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
            {loading ? 'جاري إنشاء الحساب...' : 'إنشاء حساب'}
          </Button>

          <div style={{
            textAlign: 'center',
            marginTop: '20px'
          }}>
            <p style={{
              color: '#64748b',
              fontSize: '15px',
              margin: '0'
            }}>
              لديك حساب بالفعل؟ 
              <Link to="/loginPage" style={{
                textDecoration: 'none',
                color: '#2977D5',
                marginRight: '5px',
                fontWeight: '600'
              }}>
                تسجيل الدخول
              </Link>
            </p>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}