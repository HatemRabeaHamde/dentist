import { useState } from 'react';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';

const data = [
  { name: "أحمد", star: "⭐⭐⭐⭐", title: "نظام العياده جميل جدا" },
  { name: "سارة", star: "⭐⭐⭐", title: " ماشاء الله شغل على اعلى مستوى " },
  { name: "علي", star: "⭐⭐⭐⭐⭐", title: "الخدمه حلوه اوي انصح الكل بالموثع دا " },
  { name: "نهى", star: "⭐⭐⭐", title: "جميل ما شاء الله الموقع مفهوم وبسيط" },
  { name: "ياسر", star: "⭐⭐⭐⭐", title: "اتمنى بزياره الدكتور امير من افضل الدكاتره في الموقع" },
  { name: "دينا", star: "⭐⭐", title: " ماشاء الله تطبيق متناسق" },
  { name: "احمد مبارك ابراهيم", star: "⭐⭐", title: "اتمنى اضافه مدونه " }
];

export default function ReviewsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const cardsPerPage = 3;

  const handleNext = () => {
    if (startIndex + cardsPerPage < data.length) {
      setStartIndex(startIndex + cardsPerPage);
    }
  };

  const handlePrev = () => {
    if (startIndex - cardsPerPage >= 0) {
      setStartIndex(startIndex - cardsPerPage);
    }
  };

  const currentCards = data.slice(startIndex, startIndex + cardsPerPage);

  return (
    <Container dir="rtl" className="my-5 text-end">
     

      <Row className="justify-content-center">
        {currentCards.map((item, index) => (
          <Col key={index} sm={4} className="mb-4">
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              borderRadius: '15px',
              padding: '20px',
              height: '100%',
              textAlign: 'right',
              direction: 'rtl'
            }}>
              <h5>{item.name}</h5>
              <h6>{item.star}</h6>
              <p>{item.title}</p>
            </div>
          </Col>
        ))}
      </Row>
      <Row className="justify-content-center align-items-center mb-4">
        <Col xs="auto">
          <Button variant="outline-primary" onClick={handlePrev}>السابق</Button>
        </Col>
        <Col xs="auto">
          <Button variant="outline-primary" onClick={handleNext}>التالي</Button>
        </Col>
      </Row>
    </Container>
  );
}
