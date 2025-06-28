import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert, Accordion } from 'react-bootstrap';
import CustomNavbar from '../compontets/Navbar';
import { FaPhone, FaMapMarkerAlt, FaEnvelope, FaRobot, FaUserMd, FaPaperPlane, FaTooth, FaExclamationTriangle, FaUser } from 'react-icons/fa';
import { RiCustomerService2Fill } from 'react-icons/ri';
import axios from 'axios';
import '../style/Contact.css';

export default function Contact() {
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const messagesEndRef = useRef(null);

  // Initialize chat with welcome message
  useEffect(() => {
    setMessages([
      {
        id: 1,
        text: "مرحباً! أنا المساعد الطبي للعيادة. كيف يمكنني مساعدتك اليوم؟",
        sender: 'bot',
        timestamp: new Date()
      }
    ]);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const getMedicalResponse = async (message) => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_DEEPSEEK_API_URL}/chat/completions`,
        {
          model: "deepseek-chat",
          messages: [
            {
              role: "system",
              content: "أنت مساعد طبي عربي متخصص في طب الأسنان. قدم إجابات دقيقة وواضحة بلغة عربية فصحى سهلة. لا تقدم تشخيصاً نهائياً بل إرشادات أولية. اسأل عن تفاصيل إضافية عند الحاجة."
            },
            ...messages.slice(1).map(msg => ({
              role: msg.sender === 'user' ? 'user' : 'assistant',
              content: msg.text
            })),
            {
              role: "user",
              content: message
            }
          ],
          temperature: 0.7,
          max_tokens: 500
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.REACT_APP_DEEPSEEK_API_KEY}`
          }
        }
      );

      return response.data.choices[0].message.content;
    } catch (err) {
      console.error('API Error:', err);
      throw err;
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setError(null);

    try {
      const botResponse = await getMedicalResponse(inputMessage);
      
      const botMessage = {
        id: Date.now() + 1,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      console.error('Chat error:', err);
      setError('حدث خطأ في الاتصال بالمساعد الطبي');
      
      const errorMessage = {
        id: Date.now() + 1,
        text: "عذراً، لا يمكنني الرد الآن. يرجى المحاولة لاحقاً أو الاتصال بالعيادة مباشرة.",
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 2000);
  };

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
            تواصل معنا
          </h1>
          <p className="lead" style={{ color: '#34495e', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto' }}>
            نحن هنا للإجابة على جميع استفساراتك وتقديم الدعم الطبي الذي تحتاجه
          </p>
        </Container>
      </section>

      {/* Contact Content Section */}
      <section style={{ padding: '80px 0' }}>
        <Container>
          <Row className="justify-content-center mb-5">
            <Col md={8} className="text-center">
              <div className="d-flex justify-content-center mb-4 flex-wrap">
                <Button 
                  variant={activeTab === 'chat' ? 'primary' : 'outline-primary'} 
                  className="mx-2 mb-2 rounded-pill px-4"
                  onClick={() => setActiveTab('chat')}
                >
                  <FaRobot className="me-2" /> الدردشة الذكية
                </Button>
                <Button 
                  variant={activeTab === 'form' ? 'primary' : 'outline-primary'} 
                  className="mx-2 mb-2 rounded-pill px-4"
                  onClick={() => setActiveTab('form')}
                >
                  <FaEnvelope className="me-2" /> تواصل مباشر
                </Button>
                <Button 
                  variant={activeTab === 'info' ? 'primary' : 'outline-primary'} 
                  className="mx-2 mb-2 rounded-pill px-4"
                  onClick={() => setActiveTab('info')}
                >
                  <RiCustomerService2Fill className="me-2" /> معلومات الاتصال
                </Button>
              </div>
            </Col>
          </Row>

          <Row className="justify-content-center">
            <Col lg={10}>
              {activeTab === 'chat' && (
                <Card className="border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                  <Card.Header className="bg-primary text-white d-flex align-items-center">
                    <FaRobot className="me-2" />
                    <span className="fw-bold">الدردشة الطبية الذكية</span>
                    <div className="ms-auto badge bg-light text-primary">متصل الآن</div>
                  </Card.Header>
                  <Card.Body style={{ height: '400px', overflowY: 'auto', backgroundColor: '#f5f9ff', padding: '0' }}>
                    <div className="chat-messages p-3">
                      {messages.map((msg) => (
                        <div 
                          key={msg.id} 
                          className={`d-flex mb-3 ${msg.sender === 'user' ? 'justify-content-end' : 'justify-content-start'}`}
                        >
                          <div 
                            className={`p-3 rounded-4 d-flex ${msg.sender === 'user' ? 'bg-primary text-white' : 'bg-white border'}`}
                            style={{ maxWidth: '80%' }}
                          >
                            <div className="me-2">
                              {msg.sender === 'user' ? <FaUser /> : <FaRobot />}
                            </div>
                            <div>
                              <div>{msg.text}</div>
                              <div className="text-end mt-1" style={{ fontSize: '0.7rem', opacity: 0.7 }}>
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                      {isLoading && (
                        <div className="d-flex mb-3 justify-content-start">
                          <div className="p-3 rounded-4 bg-white border d-flex" style={{ maxWidth: '80%' }}>
                            <div className="me-2"><FaRobot /></div>
                            <div className="typing-indicator">
                              <span></span>
                              <span></span>
                              <span></span>
                            </div>
                          </div>
                        </div>
                      )}
                      <div ref={messagesEndRef} />
                    </div>
                  </Card.Body>
                  <Card.Footer className="bg-light">
                    <Form onSubmit={handleSendMessage}>
                      {error && (
                        <Alert variant="danger" className="d-flex align-items-center py-2 mb-3">
                          <FaExclamationTriangle className="me-2" />
                          {error}
                        </Alert>
                      )}
                      <div className="d-flex">
                        <Form.Control
                          type="text"
                          value={inputMessage}
                          onChange={(e) => setInputMessage(e.target.value)}
                          placeholder="اكتب رسالتك هنا..."
                          className="rounded-pill me-2"
                          disabled={isLoading}
                        />
                        <Button 
                          variant="primary" 
                          type="submit" 
                          className="rounded-circle"
                          style={{ width: '45px', height: '45px' }}
                          disabled={!inputMessage.trim() || isLoading}
                        >
                          {isLoading ? '...' : <FaPaperPlane />}
                        </Button>
                      </div>
                      <div className="text-muted small mt-2">
                        ملاحظة: هذا الشات لا يغني عن استشارة الطبيب، وهو لأغراض إرشادية فقط.
                      </div>
                    </Form>
                  </Card.Footer>
                </Card>
              )}

              {activeTab === 'form' && (
                <Card className="border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                  <Card.Header className="bg-primary text-white">
                    <FaEnvelope className="me-2" />
                    <span className="fw-bold">تواصل مع الفريق الطبي</span>
                  </Card.Header>
                  <Card.Body className="p-4">
                    {submitSuccess && (
                      <Alert variant="success" className="text-center">
                        شكراً لتواصلك! سنرد عليك في أقرب وقت ممكن.
                      </Alert>
                    )}
                    <Form onSubmit={handleFormSubmit}>
                      <Row>
                        <Col md={6} className="mb-3">
                          <Form.Group controlId="formName">
                            <Form.Label>الاسم الكامل</Form.Label>
                            <Form.Control
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleFormChange}
                              required
                              placeholder="أدخل اسمك"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6} className="mb-3">
                          <Form.Group controlId="formEmail">
                            <Form.Label>البريد الإلكتروني</Form.Label>
                            <Form.Control
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleFormChange}
                              required
                              placeholder="أدخل بريدك الإلكتروني"
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col md={6} className="mb-3">
                          <Form.Group controlId="formPhone">
                            <Form.Label>رقم الهاتف</Form.Label>
                            <Form.Control
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleFormChange}
                              required
                              placeholder="أدخل رقم هاتفك"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6} className="mb-3">
                          <Form.Group controlId="formSubject">
                            <Form.Label>نوع الاستشارة</Form.Label>
                            <Form.Select 
                              name="subject" 
                              value={formData.subject}
                              onChange={handleFormChange}
                              required
                            >
                              <option value="">اختر نوع الاستشارة</option>
                              <option value="consultation">استشارة طبية</option>
                              <option value="appointment">حجز موعد</option>
                              <option value="emergency">حالة طارئة</option>
                              <option value="other">استفسار آخر</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row>
                      <Form.Group controlId="formMessage" className="mb-4">
                        <Form.Label>الرسالة</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={4}
                          name="message"
                          value={formData.message}
                          onChange={handleFormChange}
                          required
                          placeholder="أدخل رسالتك بالتفصيل"
                        />
                      </Form.Group>
                      <div className="text-center">
                        <Button 
                          variant="primary" 
                          type="submit" 
                          disabled={isSubmitting}
                          className="px-5 py-2"
                        >
                          {isSubmitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}
                        </Button>
                      </div>
                    </Form>
                  </Card.Body>
                </Card>
              )}

              {activeTab === 'info' && (
                <Row>
                  <Col md={4} className="mb-4">
                    <Card className="h-100 border-0 shadow-sm text-center" style={{ borderRadius: '15px' }}>
                      <Card.Body className="p-4">
                        <div className="bg-primary bg-opacity-10 p-3 rounded-circle d-inline-block mb-3">
                          <FaPhone size={30} className="text-primary" />
                        </div>
                        <h4 className="fw-bold mb-3">اتصل بنا</h4>
                        <p className="text-muted mb-1">الهاتف: 0123456789</p>
                        <p className="text-muted mb-1">الواتساب: 0123456789</p>
                        <p className="text-muted">الطوارئ: 0123456789</p>
                        <Button variant="outline-primary" className="mt-3">
                          اتصل الآن
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4} className="mb-4">
                    <Card className="h-100 border-0 shadow-sm text-center" style={{ borderRadius: '15px' }}>
                      <Card.Body className="p-4">
                        <div className="bg-primary bg-opacity-10 p-3 rounded-circle d-inline-block mb-3">
                          <FaMapMarkerAlt size={30} className="text-primary" />
                        </div>
                        <h4 className="fw-bold mb-3">زيارتنا</h4>
                        <p className="text-muted">
                          العنوان: شارع الملك عبدالعزيز، الرياض، المملكة العربية السعودية
                        </p>
                        <p className="text-muted">
                          أوقات العمل: من الأحد إلى الخميس، 8 صباحاً - 10 مساءً
                        </p>
                        <Button variant="outline-primary" className="mt-3">
                          عرض الخريطة
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4} className="mb-4">
                    <Card className="h-100 border-0 shadow-sm text-center" style={{ borderRadius: '15px' }}>
                      <Card.Body className="p-4">
                        <div className="bg-primary bg-opacity-10 p-3 rounded-circle d-inline-block mb-3">
                          <FaUserMd size={30} className="text-primary" />
                        </div>
                        <h4 className="fw-bold mb-3">الاستشارات</h4>
                        <p className="text-muted mb-1">البريد الإلكتروني: info@clinic.com</p>
                        <p className="text-muted">فريق الدعم: support@clinic.com</p>
                        <p className="text-muted">للشكاوى: complaints@clinic.com</p>
                        <Button variant="outline-primary" className="mt-3">
                          راسلنا عبر البريد
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              )}
            </Col>
          </Row>
        </Container>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: '60px 0', backgroundColor: '#e8f4fc' }}>
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>أسئلة شائعة حول التواصل</h2>
              <p className="text-muted">إجابات على أكثر الأسئلة شيوعاً فيما يخص التواصل مع العيادة</p>
            </Col>
          </Row>
          
          <Row className="justify-content-center">
            <Col md={8}>
              <Accordion defaultActiveKey="0" flush>
                <Accordion.Item eventKey="0" className="mb-3 border">
                  <Accordion.Header>ما هي أوقات استقبال المكالمات الهاتفية؟</Accordion.Header>
                  <Accordion.Body>
                    نستقبل المكالمات الهاتفية يومياً من الساعة 8 صباحاً حتى 10 مساءً، أما في حالات الطوارئ فنستقبل المكالمات على مدار الساعة عبر رقم الطوارئ المخصص.
                  </Accordion.Body>
                </Accordion.Item>
                
                <Accordion.Item eventKey="1" className="mb-3 border">
                  <Accordion.Header>كم تستغرق مدة الرد على رسائل البريد الإلكتروني؟</Accordion.Header>
                  <Accordion.Body>
                    نحرص على الرد على جميع رسائل البريد الإلكتروني خلال 24 ساعة كحد أقصى، وقد يكون الرد أسرع خلال أوقات العمل الرسمية.
                  </Accordion.Body>
                </Accordion.Item>
                
                <Accordion.Item eventKey="2" className="mb-3 border">
                  <Accordion.Header>هل الدردشة الذكية تحل محل الاستشارة الطبية الفعلية؟</Accordion.Header>
                  <Accordion.Body>
                    لا، الدردشة الذكية تقدم معلومات وإرشادات أولية فقط ولا تغني عن زيارة الطبيب للتشخيص الدقيق والعلاج المناسب. النصائح المقدمة عبر الشات هي لأغراض إعلامية فقط.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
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
          <h2 className="fw-bold mb-4">هل تحتاج إلى مساعدة فورية؟</h2>
          <p className="lead mb-5" style={{ maxWidth: '700px', margin: '0 auto' }}>
            فريقنا الطبي جاهز لمساعدتك في أي وقت، لا تتردد في التواصل معنا
          </p>
          <Button variant="light" size="lg" className="me-3 px-4">
            <FaPhone className="me-2" /> اتصل بنا الآن
          </Button>
          <Button variant="outline-light" size="lg" className="px-4">
            <FaEnvelope className="me-2" /> أرسل رسالة
          </Button>
        </Container>
      </section>
    </div>
  );
}