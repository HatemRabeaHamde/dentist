import { useEffect, useState } from 'react';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link, useNavigate } from 'react-router-dom';
import { useAlert } from '../CreateContext.js/AlertContext';

export default function CustomNavbar() {
  const user = JSON.parse(localStorage.getItem('user'));
  const showAlert = useAlert();
  const [token, setToken] = useState(localStorage.getItem('token'));
  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    setToken(storedToken);
  }, []);

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    showAlert('تم تسجيل الخروج بنجاح شكرا لاستخدامكم موقعنا', 'success');
    navigate('/');
  }

  return (
    <Navbar expand="lg" style={{
      backgroundColor: '#2977D5',
      height: '10vh',
      boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
      zIndex: '99',
    }}>
      <Container>
        <Navbar.Brand as={Link} to="/" style={{ color: 'white' }}>أسنان النخبة</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse
          id="basic-navbar-nav"
          style={{
            backgroundColor: '#2977D5',
            padding: '10px',
            borderRadius: '8px'
          }}
        >
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" style={{ color: 'white' }}>الرئيسية</Nav.Link>
            <Nav.Link as={Link} to="/Blog" style={{ color: 'white' }}>المدونه</Nav.Link>
            <Nav.Link as={Link} to="/AboutUs" style={{ color: 'white' }}>معلومات عنا</Nav.Link>
            <Nav.Link as={Link} to="/contact" style={{ color: 'white' }}>مساعدك الطبي</Nav.Link>
            <Nav.Link as={Link} to="/medicalteam" style={{ color: 'white' }}>اكتشف طبيبك</Nav.Link>

            <NavDropdown title={<span style={{ color: 'white' }}>المستخدم</span>} id="user-dropdown">
              {token && (
                <>
                  {user?.role === 'user' && (
                    <>
                      <NavDropdown.Item as={Link} to="/profile">الملف الشخصي</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/booking">حجز كشف</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/InquiryPage">استعلام عن كشف</NavDropdown.Item>
                    </>
                  )}

                  {user?.role === 'admin' && (
                    <>
                    <NavDropdown.Item as={Link} to="/adddoctor">تسجبل دكتور</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/profileAdmin">بروفايل الادمن</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/CreateBlogPost">اضافة منشور</NavDropdown.Item>
                    </>
                  )}

                  {user?.role === 'doctor' && (<>
                    <NavDropdown.Item as={Link} to="/doctor-profile">بروفايل الدكتور</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/PrescriptionPage">الروشته</NavDropdown.Item>
                    </>
                  )}

                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={logout}>تسجيل الخروج</NavDropdown.Item>
                </>
              )}

              {!token && (
                <NavDropdown.Item as={Link} to="/loginPage">تسجيل الدخول</NavDropdown.Item>
              )}
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
