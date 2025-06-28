import React from 'react';
import { Container, Row, Col, Card, Button, Accordion } from 'react-bootstrap';
import CustomNavbar from '../compontets/Navbar';
import { FaTooth, FaTeeth, FaTeethOpen , FaXRay } from 'react-icons/fa';
import { BiCheckShield } from 'react-icons/bi';
import { MdCleanHands } from 'react-icons/md'
export default function Services() {
  const dentalServices = [
    {
      title: "علاجات تجميل الأسنان",
      icon: <FaTooth size={40} className="text-primary mb-3" />,
      description: "ابتسامة هوليود، تبييض الأسنان، الفينير، اللومينير",
      features: ["نتائج طبيعية", "تقنيات غير مؤلمة", "استشارة مجانية"]
    },
    {
      title: "تقويم الأسنان",
      icon: <FaTeeth size={40} className="text-primary mb-3" />,
      description: "تقويم معدني، تقويم شفاف، تقويم داخلي",
      features: ["مناسب للكبار والصغار", "خطط علاج مخصصة", "متابعة دورية"]
    },
    {
      title: "زراعة الأسنان",
      icon: <FaTeethOpen size={40} className="text-primary mb-3" />,
      description: "زرعات سويسرية وألمانية بضمان مدى الحياة",
      features: ["بديل دائم للأسنان المفقودة", "تقنيات زراعة بدون ألم", "نسبة نجاح 98%"]
    },
    {
        title: "علاج عصب الأسنان",
        icon: <FaTeeth size={40} className="text-primary mb-3" />, // استبدال FaToothbrush بـ FaTeeth
        description: "علاج الجذور بأحدث الأجهزة",
        features: ["جلسة واحدة في معظم الحالات", "تخدير موضعي فعال", "حفظ السن الطبيعي"]
      },
      {
        title: "علاج عصب الأسنان",
        icon: <FaTeeth size={40} className="text-primary mb-3" />, // استبدال FaToothbrush بـ FaTeeth
        description: "علاج الجذور بأحدث الأجهزة",
        features: ["جلسة واحدة في معظم الحالات", "تخدير موضعي فعال", "حفظ السن الطبيعي"]
      },
    {
      title: "طب أسنان الأطفال",
      icon: <BiCheckShield size={40} className="text-primary mb-3" />,
      description: "عناية متخصصة بأسنان الصغار",
      features: ["عيادة أطفال مجهزة", "طاقم مدرب على التعامل مع الأطفال", "وقاية من التسوس"]
    }
  ];

  const pricingPlans = [
    {
      name: "الباقة الأساسية",
      price: "15000 جنيه",
      features: ["كشفية أولية", "تنظيف أسنان", "حشوة واحدة"],
      bestValue: false
    },
    {
      name: "الباقة الممتازة",
      price: "35000 جنيه",
      features: ["كل ما في الباقة الأساسية", "تبييض الأسنان", "3 حشوات"],
      bestValue: true
    },
    {
      name: "الباقة الشاملة",
      price: "20000 جنيه",
      features: ["كل ما في الباقة الممتازة", "جلسة تقويم", "متابعة لمدة 6 أشهر"],
      bestValue: false
    }
  ];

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
            خدماتنا الطبية
          </h1>
          <p className="lead" style={{ color: '#34495e', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto' }}>
            نقدم مجموعة متكاملة من علاجات الأسنان باستخدام أحدث التقنيات العالمية وبتنفيذ نخبة من الأطباء المتخصصين
          </p>
        </Container>
      </section>

      {/* Services Section */}
      <section style={{ padding: '80px 0' }}>
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>خدمات العيادة</h2>
              <div className="divider mx-auto" style={{ width: '80px', height: '4px', backgroundColor: '#3498db' }}></div>
            </Col>
          </Row>
          
          <Row>
            {dentalServices.map((service, index) => (
              <Col md={4} className="mb-4" key={index}>
                <Card className="h-100 border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                  <Card.Body className="text-center p-4">
                    {service.icon}
                    <h4 className="fw-bold mb-3">{service.title}</h4>
                    <p className="text-muted mb-4">{service.description}</p>
                    <ul className="text-start ps-4" style={{ listStyleType: 'none' }}>
                      {service.features.map((feature, i) => (
                        <li key={i} className="mb-2">
                          <span className="text-primary me-2">✓</span> {feature}
                        </li>
                      ))}
                    </ul>
                    <Button variant="outline-primary" className="mt-3 px-4">
                      المزيد من التفاصيل
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Pricing Section */}
      <section style={{ padding: '60px 0', backgroundColor: '#e8f4fc' }}>
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>باقات العيادة</h2>
              <p className="text-muted">اختر الباقة التي تناسبك واحصل على خصم يصل إلى 20% عند الحجز المسبق</p>
            </Col>
          </Row>
          
          <Row className="justify-content-center">
            {pricingPlans.map((plan, index) => (
              <Col lg={4} md={6} className="mb-4" key={index}>
                <Card className={`h-100 border-0 ${plan.bestValue ? 'shadow-lg' : 'shadow-sm'}`} 
                      style={{ borderRadius: '15px', border: plan.bestValue ? '2px solid #3498db' : '' }}>
                  {plan.bestValue && (
                    <div className="text-center py-2" style={{ backgroundColor: '#3498db', color: 'white' }}>
                      الأفضل قيمة
                    </div>
                  )}
                  <Card.Body className="text-center p-4">
                    <h3 className="fw-bold mb-3">{plan.name}</h3>
                    <h2 className="text-primary mb-4">{plan.price}</h2>
                    <ul className="text-start ps-0 mb-4" style={{ listStyleType: 'none' }}>
                      {plan.features.map((feature, i) => (
                        <li key={i} className="mb-3">
                          <span className="text-primary me-2">✓</span> {feature}
                        </li>
                      ))}
                    </ul>
                    <Button variant={plan.bestValue ? "primary" : "outline-primary"} className="px-4">
                      احجز الآن
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: '80px 0' }}>
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>أسئلة شائعة</h2>
              <div className="divider mx-auto" style={{ width: '80px', height: '4px', backgroundColor: '#3498db' }}></div>
            </Col>
          </Row>
          
          <Row className="justify-content-center">
            <Col md={8}>
              <Accordion defaultActiveKey="0" flush>
                <Accordion.Item eventKey="0" className="mb-3 border">
                  <Accordion.Header>كم جلسة يحتاجها تبييض الأسنان؟</Accordion.Header>
                  <Accordion.Body>
                    عادة ما تحتاج إلى جلسة واحدة في العيادة (حوالي 60 دقيقة) وقد نوصي بجلسات متابعة حسب حالة أسنانك. نقدم أيضًا مجموعات تبييض منزلية لمتابعة النتائج.
                  </Accordion.Body>
                </Accordion.Item>
                
                <Accordion.Item eventKey="1" className="mb-3 border">
                  <Accordion.Header>هل زراعة الأسنان مؤلمة؟</Accordion.Header>
                  <Accordion.Body>
                    لا، تتم الزراعة تحت تخدير موضعي فعال ولا تشعر بأي ألم أثناء العملية. قد تشعر ببعض الانزعاج البسيط بعد زوال المخدر والذي يمكن التحكم به بمسكنات عادية.
                  </Accordion.Body>
                </Accordion.Item>
                
                <Accordion.Item eventKey="2" className="mb-3 border">
                  <Accordion.Header>ما الفرق بين التقويم المعدني والشفاف؟</Accordion.Header>
                  <Accordion.Body>
                    التقويم المعدني تقليدي وفعال لكل الحالات وبتكلفة أقل، بينما التقويم الشفاف (إنفزلاين) غير مرئي ويمكن إزالته لكنه مناسب لحالات معينة فقط. سيساعدك طبيبنا في اختيار الأنسب لك.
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
          <h2 className="fw-bold mb-4">هل لديك استفسار آخر؟</h2>
          <p className="lead mb-5" style={{ maxWidth: '700px', margin: '0 auto' }}>
            فريقنا الطبي جاهز للإجابة على جميع أسئلتك وتقديم الاستشارة المجانية
          </p>
          <Button style={{marginLeft:'10px'}} variant="light" size="lg" className="me-3 px-4">
            اتصل بنا الآن
          </Button>
          <Button variant="outline-light" size="lg" className="px-4">
            احجز موعدًا
          </Button>
        </Container>
      </section>

      {/* Footer - يمكنك استخدام نفس الفوتر من صفحة AboutUs */}
    </div>
  );
}