import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';

// استخدام نفس الثيم المخصص لضمان الاتساق
const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: {
      main: '#2977D5',
    },
  },
});

export default function TermsOfService() {
  return (
    <ThemeProvider theme={theme}>
      <div style={{
        width: '100%',
        minHeight: '100vh',
        padding: '20px',
        boxSizing: 'border-box',
        backgroundColor: '#f8fafc',
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
          padding: '40px',
          border: '1px solid #f1f5f9',
          position: 'relative'
        }}>
          {/* زر العودة */}
          <Link to="/registerPage" style={{ textDecoration: 'none' }}>
            <Button 
              startIcon={<ArrowBackIosNewIcon style={{ fontSize: '16px' }} />}
              style={{
                color: '#2977D5',
                position: 'absolute',
                top: '20px',
                left: '20px',
                fontWeight: '600',
                textTransform: 'none',
                fontSize: '14px'
              }}
            >
              العودة
            </Button>
          </Link>

          {/* شعار العيادة */}
          <div style={{
            marginBottom: '30px',
            display: 'flex',
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center'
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
              fontWeight: 'bold',
              marginBottom: '15px'
            }}>
              ن
            </div>
            <h1 style={{
              color: '#1e293b',
              margin: '0',
              fontSize: '28px',
              fontWeight: '700',
            }}>
              شروط الخدمة - عيادة أسنان النخبة
            </h1>
            <p style={{
              color: '#64748b',
              margin: '10px 0 0 0',
              fontSize: '15px',
            }}>
              آخر تحديث: {new Date().toLocaleDateString('ar-EG')}
            </p>
          </div>

          <div style={{
            color: '#334155',
            lineHeight: '1.8',
            fontSize: '15px'
          }}>
            <section style={{ marginBottom: '25px' }}>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>1. مقدمة</h2>
              <p>مرحبًا بكم في عيادة أسنان النخبة. هذه الشروط والأحكام تحكم استخدامك لخدمات العيادة، وباستخدامك لهذه الخدمات فإنك توافق على الالتزام بهذه الشروط.</p>
            </section>

            <section style={{ marginBottom: '25px' }}>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>2. الحجز والمواعيد</h2>
              <ul style={{ paddingRight: '20px', listStyleType: 'disc' }}>
                <li style={{ marginBottom: '8px' }}>يجب الحجز المسبق لجميع المواعيد.</li>
                <li style={{ marginBottom: '8px' }}>في حال التأخير أكثر من 15 دقيقة، يحق للعيادة إلغاء الموعد.</li>
                <li style={{ marginBottom: '8px' }}>يجب إلغاء الموعد قبل 24 ساعة على الأقل لتجنب رسوم الإلغاء.</li>
              </ul>
            </section>

            <section style={{ marginBottom: '25px' }}>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>3. الدفع والفواتير</h2>
              <ul style={{ paddingRight: '20px', listStyleType: 'disc' }}>
                <li style={{ marginBottom: '8px' }}>الدفع يكون نقدًا أو ببطاقات الائتمان المقبولة في العيادة.</li>
                <li style={{ marginBottom: '8px' }}>جميع الأسعار تشمل ضريبة القيمة المضافة حسب الأنظمة المحلية.</li>
                <li style={{ marginBottom: '8px' }}>لا يوجد استرداد نقدي بعد تقديم الخدمة.</li>
              </ul>
            </section>

            <section style={{ marginBottom: '25px' }}>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>4. الخصوصية والبيانات</h2>
              <p>نحن نلتزم بحماية خصوصيتك وفقًا لسياسة الخصوصية الخاصة بنا. بياناتك الشخصية تستخدم فقط لتقديم الخدمات الطبية ولن يتم مشاركتها مع أطراف ثالثة دون موافقتك إلا إذا تطلب القانون ذلك.</p>
            </section>

            <section style={{ marginBottom: '25px' }}>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>5. المسؤولية</h2>
              <ul style={{ paddingRight: '20px', listStyleType: 'disc' }}>
                <li style={{ marginBottom: '8px' }}>العيادة غير مسؤولة عن أي مضاعفات ناتجة عن عدم اتباع تعليمات ما بعد العلاج.</li>
                <li style={{ marginBottom: '8px' }}>يجب إبلاغ الطبيب بأي حالات طبية خاصة أو أدوية تتناولها قبل البدء بأي علاج.</li>
              </ul>
            </section>

            <section style={{ marginBottom: '25px' }}>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>6. التعديلات على الشروط</h2>
              <p>تحتفظ العيادة بالحق في تعديل هذه الشروط في أي وقت، وسيتم إعلامك بأي تغييرات جوهرية.</p>
            </section>

            <section>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>7. التواصل معنا</h2>
              <p>لأي استفسارات بخصوص شروط الخدمة، يرجى التواصل معنا عبر:</p>
              <ul style={{ paddingRight: '20px', listStyleType: 'disc' }}>
                <li style={{ marginBottom: '8px' }}>البريد الإلكتروني: info@elite-dental.com</li>
                <li style={{ marginBottom: '8px' }}>الهاتف: 0123456789</li>
                <li>العنوان: مدينة نصر، القاهرة، مصر</li>
              </ul>
            </section>
          </div>

          <div style={{
            marginTop: '40px',
            paddingTop: '20px',
            borderTop: '1px solid #e2e8f0',
            textAlign: 'center',
            color: '#64748b',
            fontSize: '14px'
          }}>
            <p>© {new Date().getFullYear()} عيادة أسنان النخبة. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}