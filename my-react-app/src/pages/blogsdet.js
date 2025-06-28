import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { FaCalendarAlt, FaArrowLeft } from 'react-icons/fa';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import CustomNavbar from '../compontets/Navbar';

const BlogDetails = () => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogPost = async () => {
      try {
        const response = await axios.get(`https://dentist.araby-thanwy.online/api/blogs/${id}`);
        setBlog(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message || 'حدث خطأ أثناء جلب المقال');
        setLoading(false);
      }
    };

    fetchBlogPost();
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <Alert variant="danger" onClose={() => navigate('/blog')} dismissible>
          {error}
        </Alert>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <Alert variant="warning" onClose={() => navigate('/blog')} dismissible>
          المقال غير موجود
        </Alert>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <CustomNavbar />
      
      {/* Blog Details Section */}
      <section style={{ padding: '60px 0' }}>
        <Container>
          <Button 
            variant="outline-primary" 
            className="mb-4" 
            onClick={() => navigate('/blog')}
          >
            <FaArrowLeft className="me-2" /> العودة إلى المدونة
          </Button>

          <Card className="border-0 shadow-sm" style={{ borderRadius: '15px' }}>
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <small className="text-muted">
                  <FaCalendarAlt className="me-1" /> {new Date(blog.created_at).toLocaleDateString('ar-AR')}
                </small>
              </div>
              
              <Card.Title as="h1" className="fw-bold mb-4" style={{ color: '#2c3e50' }}>
                {blog.title}
              </Card.Title>
              
              {blog.image1 && (
                <div className="mb-4">
                  <img 
                    src={blog.image1} 
                    alt={blog.title}
                    className="img-fluid rounded"
                    style={{ maxHeight: '400px', objectFit: 'cover', width: '100%' }}
                  />
                </div>
              )}
              
              <Card.Text className="lead" style={{ whiteSpace: 'pre-line' }}>
                {blog.description}
              </Card.Text>
              
              {/* Additional Images */}
              <Row className="mt-4 g-3">
                {blog.image2 && (
                  <Col md={6}>
                    <img 
                      src={blog.image2} 
                      alt={blog.title}
                      className="img-fluid rounded"
                      style={{ maxHeight: '300px', objectFit: 'cover', width: '100%' }}
                    />
                  </Col>
                )}
                {blog.image3 && (
                  <Col md={6}>
                    <img 
                      src={blog.image3} 
                      alt={blog.title}
                      className="img-fluid rounded"
                      style={{ maxHeight: '300px', objectFit: 'cover', width: '100%' }}
                    />
                  </Col>
                )}
                {blog.image4 && (
                  <Col md={12}>
                    <img 
                      src={blog.image4} 
                      alt={blog.title}
                      className="img-fluid rounded"
                      style={{ maxHeight: '300px', objectFit: 'cover', width: '100%' }}
                    />
                  </Col>
                )}
              </Row>
            </Card.Body>
          </Card>
        </Container>
      </section>
    </div>
  );
};

export default BlogDetails;