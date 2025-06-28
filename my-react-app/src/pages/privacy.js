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

export default function PrivacyPolicy() {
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
              سياسة الخصوصية - عيادة أسنان النخبة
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
              <p>نحن في عيادة أسنان النخبة ندرك أهمية خصوصيتك ونلتزم بحماية بياناتك الشخصية. توضح هذه السياسة كيفية جمعنا واستخدامنا وحماية معلوماتك.</p>
            </section>

            <section style={{ marginBottom: '25px' }}>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>2. المعلومات التي نجمعها</h2>
              <p>قد نجمع الأنواع التالية من المعلومات:</p>
              <ul style={{ paddingRight: '20px', listStyleType: 'disc' }}>
                <li style={{ marginBottom: '8px' }}>المعلومات الشخصية (الاسم، العمر، الجنس، العنوان، رقم الهاتف، البريد الإلكتروني)</li>
                <li style={{ marginBottom: '8px' }}>المعلومات الطبية (التاريخ الطبي، الأدوية، الحساسيات)</li>
                <li style={{ marginBottom: '8px' }}>معلومات الدفع (لأغراض الفوترة فقط)</li>
                <li>بيانات الزيارة (التواريخ، الإجراءات، الملاحظات الطبية)</li>
              </ul>
            </section>

            <section style={{ marginBottom: '25px' }}>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>3. كيفية استخدام المعلومات</h2>
              <p>نستخدم معلوماتك للأغراض التالية:</p>
              <ul style={{ paddingRight: '20px', listStyleType: 'disc' }}>
                <li style={{ marginBottom: '8px' }}>تقديم الرعاية الصحية المناسبة</li>
                <li style={{ marginBottom: '8px' }}>إدارة الحجوزات والمواعيد</li>
                <li style={{ marginBottom: '8px' }}>تحسين خدماتنا ومرافقنا</li>
                <li style={{ marginBottom: '8px' }}>إرسال التذكيرات والمتابعات</li>
                <li>الامتثال للالتزامات القانونية</li>
              </ul>
            </section>

            <section style={{ marginBottom: '25px' }}>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>4. مشاركة المعلومات</h2>
              <p>لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك المعلومات في الحالات التالية فقط:</p>
              <ul style={{ paddingRight: '20px', listStyleType: 'disc' }}>
                <li style={{ marginBottom: '8px' }}>مع مقدمي الرعاية الصحية المشاركين في علاجك</li>
                <li style={{ marginBottom: '8px' }}>عندما يقتضي القانون أو اللوائح ذلك</li>
                <li style={{ marginBottom: '8px' }}>لأغراض البحث العلمي (بعد إزالة المعلومات الشخصية)</li>
                <li>مع شركات التأمين عند الحاجة (بموافقتك)</li>
              </ul>
            </section>

            <section style={{ marginBottom: '25px' }}>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>5. حماية البيانات</h2>
              <p>نحن نستخدم إجراءات أمنية فنية وإدارية صارمة لحماية معلوماتك، بما في ذلك:</p>
              <ul style={{ paddingRight: '20px', listStyleType: 'disc' }}>
                <li style={{ marginBottom: '8px' }}>أنظمة تشفير البيانات</li>
                <li style={{ marginBottom: '8px' }}>الوصول المقيد للمعلومات حسب الحاجة</li>
                <li style={{ marginBottom: '8px' }}>تدريب الموظفين على سرية المعلومات</li>
                <li>أنظمة النسخ الاحتياطي الآمنة</li>
              </ul>
            </section>

            <section style={{ marginBottom: '25px' }}>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>6. حقوقك</h2>
              <p>لديك الحق في:</p>
              <ul style={{ paddingRight: '20px', listStyleType: 'disc' }}>
                <li style={{ marginBottom: '8px' }}>الوصول إلى معلوماتك الشخصية</li>
                <li style={{ marginBottom: '8px' }}>طلب تصحيح المعلومات غير الدقيقة</li>
                <li style={{ marginBottom: '8px' }}>طلب حذف معلوماتك في حالات معينة</li>
                <li style={{ marginBottom: '8px' }}>طلب تقييد معالجة بياناتك</li>
                <li>تقديم شكوى إلى الجهات التنظيمية إذا لزم الأمر</li>
              </ul>
            </section>

            <section style={{ marginBottom: '25px' }}>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>7. التغييرات على السياسة</h2>
              <p>قد نقوم بتحديث هذه السياسة من وقت لآخر. سيتم نشر أي تغييرات على هذه الصفحة وإعلامك بها عند الحاجة.</p>
            </section>

            <section>
              <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '10px' }}>8. التواصل معنا</h2>
              <p>لأي استفسارات حول سياسة الخصوصية أو لممارسة حقوقك، يرجى التواصل مع:</p>
              <ul style={{ paddingRight: '20px', listStyleType: 'disc' }}>
                <li style={{ marginBottom: '8px' }}>مسؤول حماية البيانات: dpo@elite-dental.com</li>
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