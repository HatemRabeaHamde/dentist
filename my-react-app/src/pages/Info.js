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
  Tab,
  Tabs,
  Badge
} from 'react-bootstrap';
import { FaEdit, FaTrash, FaPlus, FaInfoCircle } from 'react-icons/fa';
import axios from 'axios';
import CustomNavbar from '../components/Navbar';

const InfoPage = () => {
  const [infos, setInfos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentInfo, setCurrentInfo] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [infoToDelete, setInfoToDelete] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [activeTab, setActiveTab] = useState('about');

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'about',
    is_active: true
  });

  useEffect(() => {
    const fetchInfos = async () => {
      try {
        const response = await axios.get('https://dentist.araby-thanwy.online/api/infos');
        setInfos(response.data.data || []);
        setLoading(false);
      } catch (err) {
        setError(err.message || 'حدث خطأ أثناء جلب المعلومات');
        setLoading(false);
      }
    };

    fetchInfos();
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
      
      if (currentInfo) {
        await axios.put(`https://dentist.araby-thanwy.online/api/infos/${currentInfo.id}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessMessage('تم تحديث المعلومات بنجاح');
      } else {
        await axios.post('https://dentist.araby-thanwy.online/api/infos', formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessMessage('تم إنشاء المعلومات بنجاح');
      }
      
      setShowModal(false);
      const response = await axios.get('https://dentist.araby-thanwy.online/api/infos');
      setInfos(response.data.data || []);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'حدث خطأ أثناء حفظ المعلومات');
    }
  };

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`https://dentist.araby-thanwy.online/api/infos/${infoToDelete}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setSuccessMessage('تم حذف المعلومات بنجاح');
      setShowDeleteModal(false);
      const response = await axios.get('https://dentist.araby-thanwy.online/api/infos');
      setInfos(response.data.data || []);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'حدث خطأ أثناء حذف المعلومات');
    }
  };

  const handleEdit = (info) => {
    setCurrentInfo(info);
    setFormData({
      title: info.title || '',
      content: info.content || '',
      type: info.type || 'about',
      is_active: info.is_active || true
    });
    setShowModal(true);
  };

  const handleNewInfo = () => {
    setCurrentInfo(null);
    setFormData({
      title: '',
      content: '',
      type: activeTab,
      is_active: true
    });
    setShowModal(true);
  };

  const filteredInfos = infos.filter(info => info.type === activeTab);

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
            إدارة المعلومات
          </h1>
          <p className="lead" style={{ color: '#34495e' }}>
            إدارة محتوى الصفحات الثابتة في الموقع
          </p>
        </Container>
      </header>

      <main style={{ padding: '40px 0' }}>
        <Container>
          <Card className="border-0 shadow-sm mb-4">
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0" style={{ color: '#2c3e50' }}>قائمة المعلومات</h4>
                <Button variant="primary" onClick={handleNewInfo}>
                  <FaPlus className="me-2" /> إضافة معلومات جديدة
                </Button>
              </div>

              <Tabs
                activeKey={activeTab}
                onSelect={(k) => setActiveTab(k)}
                className="mb-4"
              >
                <Tab eventKey="about" title="من نحن">
                  <InfoTabContent 
                    infos={filteredInfos} 
                    handleEdit={handleEdit} 
                    setInfoToDelete={setInfoToDelete} 
                    setShowDeleteModal={setShowDeleteModal} 
                  />
                </Tab>
                <Tab eventKey="terms" title="الشروط والأحكام">
                  <InfoTabContent 
                    infos={filteredInfos} 
                    handleEdit={handleEdit} 
                    setInfoToDelete={setInfoToDelete} 
                    setShowDeleteModal={setShowDeleteModal} 
                  />
                </Tab>
                <Tab eventKey="privacy" title="سياسة الخصوصية">
                  <InfoTabContent 
                    infos={filteredInfos} 
                    handleEdit={handleEdit} 
                    setInfoToDelete={setInfoToDelete} 
                    setShowDeleteModal={setShowDeleteModal} 
                  />
                </Tab>
              </Tabs>
            </Card.Body>
          </Card>
        </Container>
      </main>

      {/* Info Form Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{currentInfo ? 'تعديل المعلومات' : 'إضافة معلومات جديدة'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>عنوان المعلومات</Form.Label>
              <Form.Control 
                type="text" 
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>نوع المعلومات</Form.Label>
              <Form.Select 
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                required
              >
                <option value="about">من نحن</option>
                <option value="terms">الشروط والأحكام</option>
                <option value="privacy">سياسة الخصوصية</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>المحتوى</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={10} 
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check 
                type="switch"
                id="is_active"
                name="is_active"
                label="المعلومات نشطة"
                checked={formData.is_active}
                onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
              />
            </Form.Group>

            <div className="d-flex justify-content-end">
              <Button variant="secondary" className="me-2" onClick={() => setShowModal(false)}>
                إلغاء
              </Button>
              <Button variant="primary" type="submit">
                {currentInfo ? 'حفظ التعديلات' : 'إضافة المعلومات'}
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
          هل أنت متأكد أنك تريد حذف هذه المعلومات؟ لا يمكن التراجع عن هذا الإجراء.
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

const InfoTabContent = ({ infos, handleEdit, setInfoToDelete, setShowDeleteModal }) => {
  if (infos.length === 0) {
    return (
      <div className="text-center py-5">
        <FaInfoCircle size={48} className="text-muted mb-3" />
        <h4>لا توجد معلومات متاحة</h4>
        <p className="text-muted">اضغط على زر "إضافة معلومات جديدة" لبدء الإضافة</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>#</th>
            <th>العنوان</th>
            <th>المحتوى</th>
            <th>الحالة</th>
            <th>الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {infos.map((info, index) => (
            <tr key={info.id}>
              <td>{index + 1}</td>
              <td>{info.title}</td>
              <td>{info.content?.substring(0, 50)}...</td>
              <td>
                <Badge bg={info.is_active ? 'success' : 'secondary'}>
                  {info.is_active ? 'نشط' : 'غير نشط'}
                </Badge>
              </td>
              <td>
                <Button 
                  variant="outline-primary" 
                  size="sm" 
                  className="me-2"
                  onClick={() => handleEdit(info)}
                >
                  <FaEdit />
                </Button>
                <Button 
                  variant="outline-danger" 
                  size="sm"
                  onClick={() => {
                    setInfoToDelete(info.id);
                    setShowDeleteModal(true);
                  }}
                >
                  <FaTrash />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InfoPage;