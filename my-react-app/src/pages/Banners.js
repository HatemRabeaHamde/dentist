import React, { useState, useEffect } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Alert,
  Form,
  Modal,
  Table,
  Badge
} from 'react-bootstrap';
import { FaEdit, FaTrash, FaPlus, FaImage } from 'react-icons/fa';
import axios from 'axios';
import CustomNavbar from '../compontets/Navbar';

const Banners = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentBanner, setCurrentBanner] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [bannerToDelete, setBannerToDelete] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    link: '',
    is_active: true
  });

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await axios.get('https://dentist.araby-thanwy.online/api/banners');
        setBanners(response.data.data || []);
        setLoading(false);
      } catch (err) {
        setError(err.message || 'حدث خطأ أثناء جلب البانرات');
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      
      if (currentBanner) {
        await axios.put(`https://dentist.araby-thanwy.online/api/banners/${currentBanner.id}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessMessage('تم تحديث البانر بنجاح');
      } else {
        await axios.post('https://dentist.araby-thanwy.online/api/banners', formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessMessage('تم إنشاء البانر بنجاح');
      }
      
      setShowModal(false);
      // Refresh banners list
      const response = await axios.get('https://dentist.araby-thanwy.online/api/banners');
      setBanners(response.data.data || []);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'حدث خطأ أثناء حفظ البانر');
    }
  };

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`https://dentist.araby-thanwy.online/api/banners/${bannerToDelete}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setSuccessMessage('تم حذف البانر بنجاح');
      setShowDeleteModal(false);
      // Refresh banners list
      const response = await axios.get('https://dentist.araby-thanwy.online/api/banners');
      setBanners(response.data.data || []);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'حدث خطأ أثناء حذف البانر');
    }
  };

  const handleEdit = (banner) => {
    setCurrentBanner(banner);
    setFormData({
      title: banner.title || '',
      description: banner.description || '',
      image: banner.image || '',
      link: banner.link || '',
      is_active: banner.is_active || true
    });
    setShowModal(true);
  };

  const handleNewBanner = () => {
    setCurrentBanner(null);
    setFormData({
      title: '',
      description: '',
      image: '',
      link: '',
      is_active: true
    });
    setShowModal(true);
  };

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
        padding: '60px 0',
        textAlign: 'center'
      }}>
        <Container>
          <h1 className="display-4 fw-bold mb-4" style={{ color: '#2c3e50' }}>
            إدارة البانرات
          </h1>
          <p className="lead" style={{ color: '#34495e' }}>
            إضافة وتعديل وحذف البانرات الظاهرة في الموقع
          </p>
        </Container>
      </header>

      <main style={{ padding: '40px 0' }}>
        <Container>
          <Card className="border-0 shadow-sm mb-4">
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0" style={{ color: '#2c3e50' }}>قائمة البانرات</h4>
                <Button variant="primary" onClick={handleNewBanner}>
                  <FaPlus className="me-2" /> إضافة بانر جديد
                </Button>
              </div>

              {banners.length > 0 ? (
                <Table striped bordered hover responsive>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>الصورة</th>
                      <th>العنوان</th>
                      <th>الوصف</th>
                      <th>الرابط</th>
                      <th>الحالة</th>
                      <th>الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {banners.map((banner, index) => (
                      <tr key={banner.id}>
                        <td>{index + 1}</td>
                        <td>
                          {banner.image && (
                            <img 
                              src={banner.image} 
                              alt={banner.title} 
                              style={{ width: '80px', height: '50px', objectFit: 'cover' }}
                            />
                          )}
                        </td>
                        <td>{banner.title}</td>
                        <td>{banner.description?.substring(0, 30)}...</td>
                        <td>
                          <a href={banner.link} target="_blank" rel="noopener noreferrer">
                            {banner.link?.substring(0, 20)}...
                          </a>
                        </td>
                        <td>
                          <Badge bg={banner.is_active ? 'success' : 'secondary'}>
                            {banner.is_active ? 'نشط' : 'غير نشط'}
                          </Badge>
                        </td>
                        <td>
                          <Button 
                            variant="outline-primary" 
                            size="sm" 
                            className="me-2"
                            onClick={() => handleEdit(banner)}
                          >
                            <FaEdit />
                          </Button>
                          <Button 
                            variant="outline-danger" 
                            size="sm"
                            onClick={() => {
                              setBannerToDelete(banner.id);
                              setShowDeleteModal(true);
                            }}
                          >
                            <FaTrash />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <div className="text-center py-5">
                  <FaImage size={48} className="text-muted mb-3" />
                  <h4>لا توجد بانرات متاحة</h4>
                  <p className="text-muted">اضغط على زر "إضافة بانر جديد" لبدء الإضافة</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Container>
      </main>

      {/* Banner Form Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{currentBanner ? 'تعديل البانر' : 'إضافة بانر جديد'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>عنوان البانر</Form.Label>
              <Form.Control 
                type="text" 
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>وصف البانر</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={3} 
                name="description"
                value={formData.description}
                onChange={handleInputChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>رابط الصورة</Form.Label>
              <Form.Control 
                type="text" 
                name="image"
                value={formData.image}
                onChange={handleInputChange}
                required
                placeholder="https://example.com/image.jpg"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>رابط البانر (اختياري)</Form.Label>
              <Form.Control 
                type="url" 
                name="link"
                value={formData.link}
                onChange={handleInputChange}
                placeholder="https://example.com"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check 
                type="switch"
                id="is_active"
                name="is_active"
                label="البانر نشط"
                checked={formData.is_active}
                onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
              />
            </Form.Group>

            <div className="d-flex justify-content-end">
              <Button variant="secondary" className="me-2" onClick={() => setShowModal(false)}>
                إلغاء
              </Button>
              <Button variant="primary" type="submit">
                {currentBanner ? 'حفظ التعديلات' : 'إضافة البانر'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>تأكيد الحذف</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          هل أنت متأكد أنك تريد حذف هذا البانر؟ لا يمكن التراجع عن هذا الإجراء.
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
    </div>
  );
};

export default Banners;