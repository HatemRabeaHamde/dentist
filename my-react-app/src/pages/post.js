import React, { useState } from 'react';
import {
  Container,
  TextField,
  TextareaAutosize,
  Button,
  Paper,
  IconButton,
  CircularProgress,
  Box,
  Typography
} from '@mui/material';
import { Publish as PublishIcon, Image as ImageIcon } from '@mui/icons-material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreateBlogPost = () => {
  const [postData, setPostData] = useState({
    title: '',
    description: '',
    image1: null,
    image2: null,
    image3: null,
    image4: null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPostData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      setPostData(prev => ({ ...prev, [fieldName]: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('title', postData.title);
      formData.append('description', postData.description);
      
      // إضافة الصور إلى FormData
      if (postData.image1) formData.append('image1', postData.image1);
      if (postData.image2) formData.append('image2', postData.image2);
      if (postData.image3) formData.append('image3', postData.image3);
      if (postData.image4) formData.append('image4', postData.image4);

      const token = localStorage.getItem('token');
      await axios.post('https://dentist.araby-thanwy.online/api/blogs', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      navigate('/blog');
    } catch (error) {
      console.error('Error submitting post:', error);
      alert('حدث خطأ أثناء محاولة نشر المنشور');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" gutterBottom>إنشاء منشور جديد</Typography>
        
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="عنوان المنشور"
            name="title"
            value={postData.title}
            onChange={handleInputChange}
            required
            sx={{ mb: 3 }}
          />

          <TextareaAutosize
            minRows={10}
            placeholder="محتوى المنشور..."
            name="description"
            value={postData.description}
            onChange={handleInputChange}
            required
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              marginBottom: '16px',
              fontFamily: 'inherit'
            }}
          />

          {['image1', 'image2', 'image3', 'image4'].map((field, index) => (
            <Box key={field} sx={{ mb: 2 }}>
              <input
                accept="image/*"
                id={`${field}-upload`}
                type="file"
                style={{ display: 'none' }}
                onChange={(e) => handleImageUpload(e, field)}
                required={index === 0}
              />
              <label htmlFor={`${field}-upload`}>
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<ImageIcon />}
                >
                  {index === 0 ? 'الصورة الرئيسية (مطلوبة)' : `صورة إضافية ${index}`}
                </Button>
              </label>
              {postData[field] && (
                <Typography variant="caption" sx={{ ml: 1 }}>
                  {postData[field].name}
                </Typography>
              )}
            </Box>
          ))}

          <Button
            type="submit"
            variant="contained"
            startIcon={isSubmitting ? <CircularProgress size={20} /> : <PublishIcon />}
            disabled={isSubmitting || !postData.title || !postData.description || !postData.image1}
            sx={{ mt: 2 }}
          >
            {isSubmitting ? 'جاري النشر...' : 'نشر المنشور'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default CreateBlogPost;