import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert, Form, Modal, Pagination } from 'react-bootstrap';
import { FaCalendarAlt, FaEdit, FaTrash, FaPlus, FaSearch } from 'react-icons/fa';
import axios from 'axios';
import CustomNavbar from '../compontets/Navbar';
import { useNavigate } from 'react-router-dom';

const Blog = () => {
  const [blogData, setBlogData] = useState({
    data: [],
    current_page: 1,
    last_page: 1,
    total: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [currentBlog, setCurrentBlog] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image1: '',
    image2: '',
    image3: '',
    image4: ''
  });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [searchTimeout, setSearchTimeout] = useState(null);
  const navigate = useNavigate();

  const fetchBlogPosts = async (page = 1, search = '') => {
    try {
      setLoading(true);
      let url = `https://dentist.araby-thanwy.online/api/blogs?page=${page}`;
      if (search) {
        url += `&search=${encodeURIComponent(search)}`;
      }
      
      const response = await axios.get(url);
      setBlogData({
        data: response.data.data,
        current_page: response.data.current_page,
        last_page: response.data.last_page,
        total: response.data.total
      });
      setLoading(false);
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء جلب المقالات');
      setLoading(false);
    }
  };

  const checkAuth = async () => {
    try {
      const response = await axios.get('https://dentist.araby-thanwy.online/api/user', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setIsAuthenticated(true);
      setUserRole(response.data.role);
    } catch (err) {
      setIsAuthenticated(false);
    }
  };

  useEffect(() => {
    checkAuth();
    fetchBlogPosts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }
    
    setSearchTimeout(
      setTimeout(() => {
        fetchBlogPosts(1, term);
      }, 500)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      
      if (currentBlog) {
        await axios.put(`https://dentist.araby-thanwy.online/api/blogs/${currentBlog.id}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessMessage('تم تحديث المقال بنجاح');
      } else {
        await axios.post('https://dentist.araby-thanwy.online/api/blogs', formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessMessage('تم إنشاء المقال بنجاح');
      }
      
      setShowModal(false);
      fetchBlogPosts(1, searchTerm);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'حدث خطأ أثناء حفظ المقال');
    }
  };

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`https://dentist.araby-thanwy.online/api/blogs/${blogToDelete}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setSuccessMessage('تم حذف المقال بنجاح');
      setShowDeleteModal(false);
      fetchBlogPosts(1, searchTerm);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'حدث خطأ أثناء حذف المقال');
    }
  };

  const handleEdit = (blog) => {
    setCurrentBlog(blog);
    setFormData({
      title: blog.title || '',
      description: blog.description || '',
      image1: blog.image1 || '',
      image2: blog.image2 || '',
      image3: blog.image3 || '',
      image4: blog.image4 || ''
    });
    setShowModal(true);
  };

  const handleNewBlog = () => {
    setCurrentBlog(null);
    setFormData({
      title: '',
      description: '',
      image1: '',
      image2: '',
      image3: '',
      image4: ''
    });
    setShowModal(true);
  };

  const handlePageChange = (page) => {
    fetchBlogPosts(page, searchTerm);
  };

  if (loading && blogData.data.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <Alert variant="danger" onClose={() => setError(null)} dismissible>
          {error}
        </Alert>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <CustomNavbar />
      
      {successMessage && (
        <Alert variant="success" className="position-fixed top-0 end-0 m-3" style={{ zIndex: 1000 }}>
          {successMessage}
        </Alert>
      )}

      {error && (
        <Alert variant="danger" className="position-fixed top-0 end-0 m-3" style={{ zIndex: 1000 }} onClose={() => setError(null)} dismissible>
          {error}
        </Alert>
      )}

      <header style={{ 
        background: 'linear-gradient(135deg, #D4E4F4 0%, #a8d0e6 100%)', 
        padding: '80px 0',
        textAlign: 'center'
      }}>
        <Container>
          <h1 className="display-4 fw-bold mb-4" style={{ color: '#2c3e50' }}>
            مدونة عيادة الأسنان
          </h1>
          <p className="lead" style={{ color: '#34495e', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto' }}>
            أحدث المقالات والنصائح الطبية من أطبائنا المتخصصين
          </p>
          
          {isAuthenticated && (userRole === 'admin' || userRole === 'author') && (
            <Button variant="primary" className="mt-3" onClick={handleNewBlog}>
              <FaPlus className="me-2" /> مقال جديد
            </Button>
          )}
        </Container>
      </header>

      <main style={{ padding: '60px 0' }}>
        <Container>
          <Row>
            <Col lg={8}>
              {blogData.data.length > 0 ? (
                <>
                  <Row className="g-4">
                    {blogData.data.map(post => (
                      <Col md={12} key={post.id}>
                        <Card className="border-0 shadow-sm h-100" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                          <Row className="g-0">
                            {post.image1 && (
                              <Col md={5}>
                                <Card.Img 
                                  variant="top" 
                                  src={post.image1} 
                                  alt={post.title}
                                  style={{ height: '100%', objectFit: 'cover' }}
                                />
                              </Col>
                            )}
                            <Col md={post.image1 ? 7 : 12}>
                              <Card.Body className="p-4">
                                <div className="d-flex align-items-center mb-3">
                                  <small className="text-muted">
                                    <FaCalendarAlt className="me-1" /> {new Date(post.created_at).toLocaleDateString('ar-AR')}
                                  </small>
                                  
                                  {isAuthenticated && (userRole === 'admin' || userRole === 'author') && (
                                    <div className="ms-auto">
                                      <Button 
                                        variant="outline-primary" 
                                        size="sm" 
                                        className="me-2"
                                        onClick={() => handleEdit(post)}
                                      >
                                        <FaEdit />
                                      </Button>
                                      <Button 
                                        variant="outline-danger" 
                                        size="sm"
                                        onClick={() => {
                                          setBlogToDelete(post.id);
                                          setShowDeleteModal(true);
                                        }}
                                      >
                                        <FaTrash />
                                      </Button>
                                    </div>
                                  )}
                                </div>
                                <Card.Title as="h3" className="fw-bold mb-3" style={{ color: '#2c3e50' }}>
                                  {post.title}
                                </Card.Title>
                                <Card.Text className="text-muted mb-4">
                                  {post.description?.substring(0, 150) || 'لا يوجد محتوى'}...
                                </Card.Text>
                                <Button 
                                  variant="outline-primary" 
                                  size="sm" 
                                  onClick={() => navigate(`/blog/${post.id}`)}
                                >
                                  اقرأ المزيد
                                </Button>
                              </Card.Body>
                            </Col>
                          </Row>
                        </Card>
                      </Col>
                    ))}
                  </Row>

                  {blogData.last_page > 1 && (
                    <div className="d-flex justify-content-center mt-5">
                      <Pagination>
                        <Pagination.Prev 
                          disabled={blogData.current_page === 1} 
                          onClick={() => handlePageChange(blogData.current_page - 1)} 
                        />
                        
                        {Array.from({ length: blogData.last_page }, (_, i) => i + 1).map(page => (
                          <Pagination.Item
                            key={page}
                            active={page === blogData.current_page}
                            onClick={() => handlePageChange(page)}
                          >
                            {page}
                          </Pagination.Item>
                        ))}
                        
                        <Pagination.Next 
                          disabled={blogData.current_page === blogData.last_page} 
                          onClick={() => handlePageChange(blogData.current_page + 1)} 
                        />
                      </Pagination>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-5">
                  <h4>لا توجد مقالات متاحة</h4>
                  {searchTerm && (
                    <p className="text-muted">لم يتم العثور على نتائج للبحث عن "{searchTerm}"</p>
                  )}
                  {!searchTerm && (
                    <p className="text-muted">لا توجد مقالات متاحة حاليًا</p>
                  )}
                </div>
              )}
            </Col>

            <Col lg={4}>
              <div className="ps-lg-4">
                <Card className="border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                  <Card.Body className="p-4">
                    <h4 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>بحث</h4>
                    <div className="input-group">
                      <Form.Control
                        type="text"
                        placeholder="ابحث في المدونة..."
                        value={searchTerm}
                        onChange={(e) => handleSearch(e.target.value)}
                        style={{ borderRadius: '10px' }}
                      />
                      {loading && (
                        <Spinner animation="border" size="sm" className="ms-2 align-self-center" />
                      )}
                    </div>
                  </Card.Body>
                </Card>

                {isAuthenticated && (userRole === 'admin' || userRole === 'author') && (
                  <Card className="border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                    <Card.Body className="p-4">
                      <h4 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>لوحة التحكم</h4>
                      <div className="d-grid gap-2">
                        <Button variant="primary" onClick={handleNewBlog}>
                          <FaPlus className="me-2" /> إنشاء مقال جديد
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                )}

                <Card className="border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                  <Card.Body className="p-4">
                    <h4 className="fw-bold mb-4" style={{ color: '#2c3e50' }}>مقالات شائعة</h4>
                    <div className="list-group list-group-flush">
                      {blogData.data.slice(0, 3).map((post, index) => (
                        <button 
                          key={index}
                          className="list-group-item list-group-item-action border-0 py-3 px-0 text-start"
                          onClick={() => navigate(`/blog/${post.id}`)}
                        >
                          <h6 className="fw-bold mb-1">{post.title}</h6>
                          <small className="text-muted">
                            <FaCalendarAlt className="me-1" /> {new Date(post.created_at).toLocaleDateString('ar-AR')}
                          </small>
                        </button>
                      ))}
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </Col>
          </Row>
        </Container>
      </main>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{currentBlog ? 'تعديل المقال' : 'مقال جديد'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>عنوان المقال</Form.Label>
              <Form.Control 
                type="text" 
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>وصف المقال</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={6} 
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>رابط الصورة 1 (اختياري)</Form.Label>
                  <Form.Control 
                    type="text" 
                    name="image1"
                    value={formData.image1}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image1.jpg"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>رابط الصورة 2 (اختياري)</Form.Label>
                  <Form.Control 
                    type="text" 
                    name="image2"
                    value={formData.image2}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image2.jpg"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>رابط الصورة 3 (اختياري)</Form.Label>
                  <Form.Control 
                    type="text" 
                    name="image3"
                    value={formData.image3}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image3.jpg"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>رابط الصورة 4 (اختياري)</Form.Label>
                  <Form.Control 
                    type="text" 
                    name="image4"
                    value={formData.image4}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image4.jpg"
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="d-flex justify-content-end">
              <Button variant="secondary" className="me-2" onClick={() => setShowModal(false)}>
                إلغاء
              </Button>
              <Button variant="primary" type="submit">
                {currentBlog ? 'حفظ التعديلات' : 'إنشاء المقال'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>تأكيد الحذف</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          هل أنت متأكد أنك تريد حذف هذا المقال؟ لا يمكن التراجع عن هذا الإجراء.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            إلغاء
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            حذف
          </Button>
        </Modal.Footer>
      </Modal>

      <section style={{ 
        padding: '60px 0',
        background: 'linear-gradient(135deg, #3498db 0%, #2c3e50 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <Container>
          <h2 className="fw-bold mb-4">هل لديك أي استفسارات طبية؟</h2>
          <p className="lead mb-5" style={{ maxWidth: '700px', margin: '0 auto' }}>
            فريقنا الطبي متاح للإجابة على جميع استفساراتك المتعلقة بصحة الفم والأسنان
          </p>
          <Button variant="light" size="lg" className="px-4 me-3" onClick={() => navigate('/booking')}>
            احجز استشارة
          </Button>
          <Button variant="outline-light" size="lg" className="px-4" onClick={() => navigate('/contact')}>
            اتصل بنا
          </Button>
        </Container>
      </section> 
    </div>
  );
};

export default Blog;