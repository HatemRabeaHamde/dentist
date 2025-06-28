import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Spinner } from 'react-bootstrap';
import CustomNavbar from '../compontets/Navbar';
import InformationCard from '../compontets/InformationCard';
import { Facebook, Instagram, Twitter } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import Badge from '@mui/material/Badge';  
import axios from 'axios';
import { useAlert } from '../CreateContext.js/AlertContext';

export default function AboutUs() {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const showAlert = useAlert();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get("https://dentist.araby-thanwy.online/api/doctores");
        const formattedDoctors = response.data.doctores.map(doctor => ({
          id: doctor.id,
          name: doctor.name,
          position: doctor.specialization || "طبيب أسنان",
          img: doctor.image ? `https://dentist.araby-thanwy.online/${doctor.image}` : "https://via.placeholder.com/300",
          bio: doctor.bio || "طبيب أسنان متخصص",
          available: doctor.status === 'active'
        }));
        setTeamMembers(formattedDoctors);
      } catch (error) {
        console.error("Error fetching doctors:", error);
        showAlert("فشل في تحميل بيانات الأطباء", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) {
    return (
      <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }} dir="rtl">
        <CustomNavbar />
        <Container className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
          <Spinner animation="border" variant="primary" />
        </Container>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }} dir="rtl">
      <CustomNavbar />

      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(135deg, #D4E4F4 0%, #a8d0e6 100%)', padding: '80px 0' }}>
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="display-4 fw-bold mb-4" style={{ color: '#2c3e50' }}>
                عيادة أسنان النخبة لطب الأسنان
              </h1>
              <p className="lead" style={{ color: '#34495e', lineHeight: '1.8' }}>
                نقدم رعاية أسنان شاملة باستخدام أحدث التقنيات وبتجربة مريحة خالية من الألم
              </p>
              <Button as={Link} to={'/booking'} variant="primary" size="lg" className="mt-3">
                احجز موعدك الآن
              </Button>
            </Col>
            <Col md={6}>
              <div
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80)',
                  height: '350px',
                  backgroundSize: 'cover',
                  borderRadius: '20px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
              ></div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* About Clinic Section */}
      <section style={{ padding: '80px 0' }}>
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>عن العيادة</h2>
              <div className="divider mx-auto" style={{ width: '80px', height: '4px', backgroundColor: '#3498db' }}></div>
            </Col>
          </Row>
          <Row className="align-items-center">
            <Col md={6}>
              <p style={{ fontSize: '1.1rem', lineHeight: '2', color: '#34495e' }}>
                تأسست عيادة أسنان النخبه عام 2019 بهدف تقديم خدمات طب الأسنان بمعايير عالمية. نحن نؤمن بأن كل مريض يستحق ابتسامة جميلة وصحية، لذلك نقدم مجموعة شاملة من العلاجات باستخدام أحدث الأجهزة والتقنيات.
              </p>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                <li className="mb-3">
                  <span className="fw-bold" style={{ color: '#3498db' }}>✓</span> عيادات مجهزة بأحدث التقنيات
                </li>
                <li className="mb-3">
                  <span className="fw-bold" style={{ color: '#3498db' }}>✓</span> فريق طبي على أعلى مستوى من الخبرة
                </li>
                <li className="mb-3">
                  <span className="fw-bold" style={{ color: '#3498db' }}>✓</span> بيئة معقمة وآمنة تماماً
                </li>
              </ul>
            </Col>
            <Col md={6}>
              <div
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80)',
                  height: '350px',
                  backgroundSize: 'cover',
                  borderRadius: '20px'
                }}
              ></div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Team Section */}
      <section style={{ padding: '60px 0', backgroundColor: '#e8f4fc' }}>
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>فريقنا الطبي</h2>
              <p className="text-muted">فريق من أفضل الأطباء المتخصصين في مختلف مجالات طب الأسنان</p>
            </Col>
          </Row>
          <Row>
            {teamMembers.length > 0 ? (
              teamMembers.map((member) => (
                <Col md={4} key={member.id} className="mb-4">
                  <div 
                    style={{ 
                      transition: 'all 0.3s ease',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                      ':hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                      }
                    }}
                    className="hover-effect"
                  >
                    <InformationCard
                      imgphoto={member.img}
                      title={
                        <>
                          <h5 className="fw-bold mb-1">{member.name}</h5>
                          <p className="text-primary mb-2">{member.position}</p>
                          <p className="text-muted">{member.bio}</p>
                          {!member.available && (
                            <Badge bg="danger" className="mb-2">
                              غير متاح حالياً
                            </Badge>
                          )}
                        </>
                      }
                      style={{
                        transition: 'all 0.3s ease',
                        ':hover': {
                          transform: 'translateY(-5px)',
                          boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                        }
                      }}
                    />
                  </div>
                </Col>
              ))
            ) : (
              <Col className="text-center">
                <p>لا يوجد أطباء متاحين حالياً</p>
              </Col>
            )}
          </Row>
        </Container>
      </section>

      {/* Social Media Section */}
      <section style={{ padding: '60px 0' }}>
        <Container>
          <Row className="mb-4">
            <Col className="text-center">
              <h2 className="fw-bold mb-3" style={{ color: '#2c3e50' }}>تواصل معنا على وسائل التواصل الاجتماعي</h2>
              <p className="text-muted">تابعنا للحصول على أحدث النصائح والعروض</p>
            </Col>
          </Row>
          <Row className="justify-content-center">
            <Col xs="auto" className="mx-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <Button variant="primary" size="lg" className="rounded-circle p-3">
                  <Facebook fontSize="large" />
                </Button>
              </a>
            </Col>
            <Col xs="auto" className="mx-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <Button variant="danger" size="lg" className="rounded-circle p-3">
                  <Instagram fontSize="large" />
                </Button>
              </a>
            </Col>
            <Col xs="auto" className="mx-3">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <Button variant="info" size="lg" className="rounded-circle p-3">
                  <Twitter fontSize="large" />
                </Button>
              </a>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#2c3e50', color: 'white', padding: '40px 0' }}>
        <Container>
          <Row>
            <Col md={4} className="mb-4">
              <h5 className="mb-3">عيادة أسنان النخبه</h5>
              <p>نقدم خدمات طب الأسنان بمعايير عالمية لضمان صحة فمك وابتسامة مشرقة</p>
            </Col>
            <Col md={4} className="mb-4">
              <h5 className="mb-3">روابط سريعة</h5>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                <li className="mb-2">
                  <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>الرئيسية</Link>
                </li>
                <li className="mb-2">
                  <Link to="/services" style={{ color: 'white', textDecoration: 'none' }}>الخدمات</Link>
                </li>
                <li className="mb-2">
                  <Link to="/medicalteam" style={{ color: 'white', textDecoration: 'none' }}>الفريق الطبي</Link>
                </li>
                <li>
                  <Link to="/contactus" style={{ color: 'white', textDecoration: 'none' }}>اتصل بنا</Link>
                </li>
              </ul>
            </Col>
            <Col md={4}>
              <h5 className="mb-3">اتصل بنا</h5>
              <p className="mb-2">📍العنوان: المنيا شارع عمر الفاروق</p>
              <p className="mb-2">📞 الهاتف: 01066041762</p>
              <p className="mb-2">✉ البريد: info@dentalcare.com</p>
            </Col>
          </Row>
        </Container>
      </footer>

      {/* إضافة CSS للتأثيرات */}
      <style>
        {`
          .hover-effect:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.2) !important;
            transition: all 0.3s ease;
          }
          .hover-effect:hover h5 {
            color: #3498db;
          }
        `}
      </style>
    </div>
  );
}