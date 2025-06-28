import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import CustomNavbar from '../compontets/Navbar';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import { MdSupportAgent } from 'react-icons/md';

export default function ContactUs() {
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
            اتصل بنا
          </h1>
          <p className="lead" style={{ color: '#34495e', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto' }}>
            نحن هنا للإجابة على جميع استفساراتك. لا تتردد في التواصل معنا بأي طريقة تفضلها
          </p>
        </Container>
      </section>

      {/* Contact Info */}
      <section style={{ padding: '60px 0', backgroundColor: '#e8f4fc' }}>
        <Container>
          <Row className="g-4">
            <Col md={4}>
              <Card className="h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '15px' }}>
                <div className="text-primary mb-3">
                  <FaPhone size={30} />
                </div>
                <h4 className="fw-bold mb-3">اتصل بنا</h4>
                <p className="text-muted mb-2">للحجز والاستفسارات:</p>
                <h5 className="fw-bold">+966 12 345 6789</h5>
                <p className="text-muted mt-3 mb-2">الدعم الفني:</p>
                <h5 className="fw-bold">+966 12 345 6780</h5>
              </Card>
            </Col>
            
            <Col md={4}>
              <Card className="h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '15px' }}>
                <div className="text-primary mb-3">
                  <FaMapMarkerAlt size={30} />
                </div>
                <h4 className="fw-bold mb-3">عنوان العيادة</h4>
                <p className="text-muted">
                  المنيا شارع المحطه امام داخل برج الساعه<br />
                 المنيا 23 جمهورية مصر العربيه
                </p>
                <Button variant="outline-primary" size="sm" className="mt-2">
                  عرض على الخريطة
                </Button>
              </Card>
            </Col>
            
            <Col md={4}>
              <Card className="h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '15px' }}>
                <div className="text-primary mb-3">
                  <FaClock size={30} />
                </div>
                <h4 className="fw-bold mb-3">ساعات العمل</h4>
                <p className="text-muted mb-1">
                  <span className="fw-bold">الأحد - الخميس:</span> 8 صباحاً - 10 مساءً
                </p>
                <p className="text-muted mb-1">
                  <span className="fw-bold">الجمعة:</span> 4 مساءً - 10 مساءً
                </p>
                <p className="text-muted">
                  <span className="fw-bold">السبت:</span> مغلق
                </p>
                {/* <Badge bg="success" className="mt-2">
                  متاح حالياً
                </Badge> */}
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact Form & Map */}
      <section style={{ padding: '80px 0' }}>
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>أرسل لنا رسالة</h2>
              <div className="divider mx-auto" style={{ width: '80px', height: '4px', backgroundColor: '#3498db' }}></div>
            </Col>
          </Row>
          
          <Row className="g-4">
            <Col lg={6}>
              <Card className="h-100 border-0 shadow-sm p-4" style={{ borderRadius: '15px' }}>
                <Form>
                  <Row className="mb-3">
                    <Col md={6}>
                      <Form.Group controlId="formName" className="mb-3">
                        <Form.Label className="fw-bold">الاسم الكامل</Form.Label>
                        <Form.Control type="text" placeholder="أدخل اسمك" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="formEmail" className="mb-3">
                        <Form.Label className="fw-bold">البريد الإلكتروني</Form.Label>
                        <Form.Control type="email" placeholder="أدخل بريدك الإلكتروني" />
                      </Form.Group>
                    </Col>
                  </Row>
                  
                  <Form.Group controlId="formSubject" className="mb-3">
                    <Form.Label className="fw-bold">الموضوع</Form.Label>
                    <Form.Control type="text" placeholder="موضوع الرسالة" />
                  </Form.Group>
                  
                  <Form.Group controlId="formMessage" className="mb-4">
                    <Form.Label className="fw-bold">الرسالة</Form.Label>
                    <Form.Control as="textarea" rows={5} placeholder="أدخل رسالتك هنا..." />
                  </Form.Group>
                  
                  <Button variant="primary" size="lg" className="w-100">
                    <FaPaperPlane className="me-2" /> إرسال الرسالة
                  </Button>
                </Form>
              </Card>
            </Col>
            
            <Col lg={6}>
              <Card className="h-100 border-0 shadow-sm" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3446.440607249295!2d30.7503475!3d28.0841566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1459d0b65efb8b25%3A0xf9f0e16d7cbb2f1e!2z2YXYr9mK2YbYqSDYp9mE2YXZhNiq2YPZitip!5e0!3m2!1sar!2seg!4v1714123456789!5m2!1sar!2seg" 
                  width="100%" 
                  height="100%" 
                  style={{ minHeight: '400px', border: 'none' }}
                  allowFullScreen="" 
                  loading="lazy"
                  title="موقع العيادة على الخريطة"
                ></iframe>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: '60px 0', backgroundColor: '#e8f4fc' }}>
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>أسئلة متكررة</h2>
              <div className="divider mx-auto" style={{ width: '80px', height: '4px', backgroundColor: '#3498db' }}></div>
            </Col>
          </Row>
          
          <Row>
            <Col md={6}>
              <div className="accordion" id="faqAccordion">
                <div className="accordion-item border-0 mb-3 rounded shadow-sm">
                  <h3 className="accordion-header" id="headingOne">
                    <button 
                      className="accordion-button collapsed" 
                      type="button" 
                      data-bs-toggle="collapse" 
                      data-bs-target="#collapseOne"
                      style={{ backgroundColor: 'white', color: '#2c3e50' }}
                    >
                      كيف يمكنني حجز موعد؟
                    </button>
                  </h3>
                  <div id="collapseOne" className="accordion-collapse collapse" aria-labelledby="headingOne" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      يمكنك حجز موعد عن طريق الاتصال بنا على الأرقام المذكورة أعلاه، أو من خلال تعبئة نموذج الحجز على موقعنا الإلكتروني، أو عبر تطبيق العيادة.
                    </div>
                  </div>
                </div>
                
                <div className="accordion-item border-0 mb-3 rounded shadow-sm">
                  <h3 className="accordion-header" id="headingTwo">
                    <button 
                      className="accordion-button collapsed" 
                      type="button" 
                      data-bs-toggle="collapse" 
                      data-bs-target="#collapseTwo"
                      style={{ backgroundColor: 'white', color: '#2c3e50' }}
                    >
                      ما هي وسائل الدفع المتاحة؟
                    </button>
                  </h3>
                  <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      نقبل الدفع نقداً وبالبطاقات الائتمانية (فيزا، ماستركارد، أمريكان إكسبريس) بالإضافة إلى المحافظ الإلكترونية مثل أبل باي وجوجل باي.
                    </div>
                  </div>
                </div>
              </div>
            </Col>
            
            <Col md={6}>
              <div className="accordion" id="faqAccordion2">
                <div className="accordion-item border-0 mb-3 rounded shadow-sm">
                  <h3 className="accordion-header" id="headingThree">
                    <button 
                      className="accordion-button collapsed" 
                      type="button" 
                      data-bs-toggle="collapse" 
                      data-bs-target="#collapseThree"
                      style={{ backgroundColor: 'white', color: '#2c3e50' }}
                    >
                      هل لديكم تأمين طبي؟
                    </button>
                  </h3>
                  <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#faqAccordion2">
                    <div className="accordion-body">
                      نعم، نحن نتعامل مع معظم شركات التأمين الطبي في المملكة. يرجى التحقق من أن تأمينك يشمل علاجات الأسنان قبل الحضور.
                    </div>
                  </div>
                </div>
                
                <div className="accordion-item border-0 mb-3 rounded shadow-sm">
                  <h3 className="accordion-header" id="headingFour">
                    <button 
                      className="accordion-button collapsed" 
                      type="button" 
                      data-bs-toggle="collapse" 
                      data-bs-target="#collapseFour"
                      style={{ backgroundColor: 'white', color: '#2c3e50' }}
                    >
                      ما هي سياسة الإلغاء أو التعديل؟
                    </button>
                  </h3>
                  <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#faqAccordion2">
                    <div className="accordion-body">
                      يمكنك إلغاء أو تعديل موعدك قبل 24 ساعة على الأقل دون أي رسوم. في حال التأخير أكثر من 15 دقيقة، قد يتم تأجيل موعدك حسب توفر الطبيب.
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Support Section */}
      <section style={{ 
        padding: '60px 0',
        background: 'linear-gradient(135deg, #3498db 0%, #2c3e50 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <Container>
          <div className="mb-4">
            <MdSupportAgent size={60} />
          </div>
          <h2 className="fw-bold mb-4">الدعم الفني على مدار الساعة</h2>
          <p className="lead mb-5" style={{ maxWidth: '700px', margin: '0 auto' }}>
            فريق الدعم لدينا متاح 24/7 للإجابة على استفساراتكم الطارئة. لا تتردد في الاتصال بنا في أي وقت
          </p>
          <Button variant="light" style={{marginLeft:'10px'}} size="lg" className="me-3 px-4">
            <FaPhone className="me-2" /> اتصل الآن
          </Button>
          <Button variant="outline-light" size="lg" className="px-4">
            <FaEnvelope className="me-2" /> راسلنا عبر البريد
          </Button>
        </Container>
      </section>

      {/* Footer - يمكنك استخدام نفس الفوتر من الصفحات الأخرى */}
    </div>
  );
}