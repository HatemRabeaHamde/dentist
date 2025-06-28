import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Spinner } from 'react-bootstrap';
import CustomNavbar from '../compontets/Navbar';
import { FaStethoscope, FaClinicMedical, FaAward, FaUserMd, FaTooth, FaTeeth } from 'react-icons/fa';
import { BiClinic, BiCalendarHeart } from 'react-icons/bi';
import { MdMedicalServices, MdWorkspacePremium } from 'react-icons/md';
import defaultDoctorImage from '../imgs/messi.jpg'; // صورة افتراضية للأطباء
import axios from 'axios';
import { useAlert } from '../CreateContext.js/AlertContext';

export default function MedicalTeam() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const showAlert = useAlert();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get("https://dentist.araby-thanwy.online/api/doctores");
        // تحويل بيانات API لتتناسب مع بنية الكومبوننت
        const formattedDoctors = response.data.doctores.map(doctor => ({
          id: doctor.id,
          name: doctor.name,
          position: doctor.specialization,
          img: doctor.image ? `https://dentist.araby-thanwy.online/${doctor.image}` : defaultDoctorImage,
          bio: doctor.bio || "طبيب أسنان متخصص",
          specialties: doctor.specialization ? [doctor.specialization] : ["طبيب أسنان عام"],
          experience: doctor.experience || "5 سنوات",
          rate: 5,
          available: doctor.status === 'active'
        }));
        setDoctors(formattedDoctors);
      } catch (error) {
        console.error("Error fetching doctors:", error);
        showAlert("فشل في تحميل بيانات الأطباء", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const stats = [
    { icon: <FaUserMd size={30} />, number: `${doctors.length}+`, text: "طبيب متخصص" },
    { icon: <BiClinic size={30} />, number: "10+", text: "سنوات خبرة" },
    { icon: <MdMedicalServices size={30} />, number: "50+", text: "خدمة طبية" },
    { icon: <BiCalendarHeart size={30} />, number: "98%", text: "رضا المرضى" }
  ];

  if (loading) {
    return (
      <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
        <CustomNavbar />
        <Container className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
          <Spinner animation="border" variant="primary" />
        </Container>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <CustomNavbar />
      
      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #D4E4F4 0%, #a8d0e6 100%)', 
        padding: '80px 0',
        textAlign: 'center'
      }}>
        <Container>
          <h1 className="display-4 fw-bold mb-4" style={{ color: '#2c3e50' }}>
            فريقنا الطبي
          </h1>
          <p className="lead" style={{ color: '#34495e', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto' }}>
            نخبة من أفضل أطباء الأسنان المتخصصين في مختلف المجالات، يجمعون بين الخبرة الطويلة وأحدث التقنيات العالمية
          </p>
        </Container>
      </section>

      {/* Team Stats */}
      <section style={{ padding: '60px 0', backgroundColor: '#e8f4fc' }}>
        <Container>
          <Row className="g-4">
            {stats.map((stat, index) => (
              <Col md={3} sm={6} key={index}>
                <Card className="h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '15px' }}>
                  <div className="text-primary mb-3">{stat.icon}</div>
                  <h2 className="fw-bold mb-2">{stat.number}</h2>
                  <p className="text-muted mb-0">{stat.text}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Team Members */}
      <section style={{ padding: '80px 0' }}>
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>أطباؤنا المتخصصون</h2>
              <div className="divider mx-auto" style={{ width: '80px', height: '4px', backgroundColor: '#3498db' }}></div>
            </Col>
          </Row>
          
          {doctors.length === 0 ? (
            <Row>
              <Col className="text-center">
                <p className="lead">لا يوجد أطباء متاحين حالياً</p>
              </Col>
            </Row>
          ) : (
            <Row className="g-4">
              {doctors.map((member, index) => (
                <Col lg={3} md={6} key={member.id}>
                  <Card className="h-100 border-0 shadow-sm" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '250px', 
                        backgroundImage: `url(${member.img})`, 
                        backgroundSize: 'cover', 
                        backgroundPosition: 'top' 
                      }}
                    >
                      {member.available ? (
                        <Badge bg="success" className="position-absolute top-0 end-0 m-3">
                          متاح حالياً
                        </Badge>
                      ) : (
                        <Badge bg="danger" className="position-absolute top-0 end-0 m-3">
                          غير متاح حالياً
                        </Badge>
                      )}
                    </div>
                    <Card.Body className="p-4">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h5 className="fw-bold mb-1">{member.name}</h5>
                          <p className="text-primary mb-2">{member.position}</p>
                        </div>
                        <div className="text-warning">
                          {[...Array(5)].map((_, i) => (
                            <span key={i}>{i < member.rate ? '★' : '☆'}</span>
                          ))}
                        </div>
                      </div>
                      
                      <p className="text-muted mb-3">{member.bio}</p>
                      
                      <div className="mb-3">
                        <h6 className="fw-bold mb-2">التخصصات:</h6>
                        <div className="d-flex flex-wrap gap-2">
                          {member.specialties.map((spec, i) => (
                            <Badge key={i} bg="light" text="primary" className="border border-primary">
                              {spec}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="text-muted">
                          <FaAward className="me-1" /> خبرة: {member.experience}
                        </span>
                        <Button 
                          variant={member.available ? "primary" : "secondary"} 
                          size="sm" 
                          disabled={!member.available}
                          href={`/booking?doctorId=${member.id}`}
                        >
                          حجز موعد
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>

      {/* Why Choose Us */}
      <section style={{ padding: '60px 0', backgroundColor: '#e8f4fc' }}>
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h2 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>لماذا تختار فريقنا؟</h2>
              <div className="mb-4">
                <div className="d-flex mb-3">
                  <MdWorkspacePremium size={24} className="text-primary me-3 mt-1" />
                  <div>
                    <h5 className="fw-bold mb-2">أطباء معتمدون</h5>
                    <p className="text-muted mb-0">فريقنا حاصل على أعلى الشهادات العلمية والتدريبية من أفضل الجامعات العالمية</p>
                  </div>
                </div>
                <div className="d-flex mb-3">
                  <FaClinicMedical size={24} className="text-primary me-3 mt-1" />
                  <div>
                    <h5 className="fw-bold mb-2">تقنيات متطورة</h5>
                    <p className="text-muted mb-0">نستخدم أحدث الأجهزة والتقنيات في مجال طب الأسنان لضمان أفضل النتائج</p>
                  </div>
                </div>
                <div className="d-flex">
                  <FaStethoscope size={24} className="text-primary me-3 mt-1" />
                  <div>
                    <h5 className="fw-bold mb-2">رعاية شاملة</h5>
                    <p className="text-muted mb-0">نقدم خطة علاجية متكاملة لكل مريض حسب احتياجاته الفردية</p>
                  </div>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div 
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80)',
                  height: '400px',
                  backgroundSize: 'cover',
                  borderRadius: '20px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
              ></div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section style={{ 
        padding: '60px 0',
        background: 'linear-gradient(135deg, #3498db 0%, #2c3e50 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <Container>
          <h2 className="fw-bold mb-4">هل تريد الانضمام إلى فريقنا؟</h2>
          <p className="lead mb-5" style={{ maxWidth: '700px', margin: '0 auto' }}>
            نحن نبحث دائمًا عن أطباء متميزين لتعزيز فريقنا. إذا كنت طبيب أسنان مؤهل، نرحب بك للانضمام إلينا
          </p>
          <Button variant="light" size="lg" className="me-3 px-4">
            التقدم للوظيفة
          </Button>
          <Button style={{marginRight:'10px'}} variant="outline-light" size="lg" className="px-4">
            تواصل معنا
          </Button>
        </Container>
      </section>
    </div>
  );
}