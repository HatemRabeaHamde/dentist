import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAlert } from '../CreateContext.js/AlertContext';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// إنشاء ثيم مخصص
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

export default function LoginPage() {
  const navigate = useNavigate();
  const showAlert = useAlert();

  const [login, setLogin] = useState({
    email: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!login.email) return showAlert("من فضلك ادخل البريد الالكتروني", "error");
    if (!login.password) return showAlert("من فضلك ادخل كلمة المرور", "error");

    setLoading(true);
    
    try {
      const response = await axios.post("https://dentist.araby-thanwy.online/api/login", {
        email: login.email,
        password: login.password
      }, {
        headers: { "Content-Type": "application/json" }
      });

      const token = response.data.access_token;
      localStorage.setItem("token", token);

      const userResponse = await axios.get("https://dentist.araby-thanwy.online/api/user", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      localStorage.setItem("user", JSON.stringify(userResponse.data));
      navigate("/");
      showAlert("تم تسجيل الدخول بنجاح", "success");
    } catch (error) {
      const msg = error.response?.data?.message || "حدث خطأ أثناء محاولة تسجيل الدخول";
      showAlert("فشل تسجيل الدخول: " + msg, "error");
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
            مرحبًا بك في عيادة أسنان النخبة
          </h1>

          <p style={{
            color: '#64748b',
            marginBottom: '30px',
            fontSize: '15px',
            lineHeight: '1.6'
          }}>
            يرجى تسجيل الدخول للوصول إلى حسابك
          </p>

          <div style={{ marginBottom: '20px', textAlign: 'right' }}>
            <TextField
              label="البريد الإلكتروني"
              variant="outlined"
              fullWidth
              value={login.email}
              onChange={(e) => setLogin({ ...login, email: e.target.value })}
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

          <div style={{ marginBottom: '10px', textAlign: 'right' }}>
            <TextField
              label="كلمة المرور"
              type="password"
              variant="outlined"
              fullWidth
              value={login.password}
              onChange={(e) => setLogin({ ...login, password: e.target.value })}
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
            <Link to="/RegisterPage" style={{
              textDecoration: 'none',
              color: '#2977D5',
              fontSize: '14px',
              fontWeight: '500',
              display: 'inline-flex',
              alignItems: 'center'
            }}>
              لا تمتلك حساب؟ 
              <span style={{ marginRight: '5px', fontWeight: '700' }}>سجل الآن</span>
            </Link>
          </div>

          <Button
            onClick={handleLogin}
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
            {loading ? 'جاري التحميل...' : 'تسجيل الدخول'}
          </Button>

          <div style={{
            position: 'relative',
            margin: '20px 0',
            textAlign: 'center'
          }}>

          </div>


        </div>
      </div>
    </ThemeProvider>
  );
}