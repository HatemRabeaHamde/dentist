import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAlert } from '../CreateContext.js/AlertContext';

export default function EditProfileDialog({ open, handleClose, user, token, onUpdated }) {
  const showAlert = useAlert();
  const [form, setForm] = useState({
    name: '', phone: '', address: '', age: '', email: ''
  });

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
        age: user.age || '',
        email: user.email || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`https://dentist.araby-thanwy.online/api/user/update`, form, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => {
      showAlert("تم تعديل البيانات بنجاح", "success");
      localStorage.setItem("user", JSON.stringify({ ...user, ...form }));
      onUpdated();
      handleClose();
    })
    .catch(() => {
      showAlert("حدث خطأ أثناء تعديل البيانات", "error");
    });
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>تعديل البيانات الشخصية</DialogTitle>
      <DialogContent>
        <TextField fullWidth name="name" label="الاسم" margin="dense" value={form.name} onChange={handleChange} />
        <TextField fullWidth name="phone" label="رقم الهاتف" margin="dense" value={form.phone} onChange={handleChange} />
        <TextField fullWidth name="address" label="العنوان" margin="dense" value={form.address} onChange={handleChange} />
        <TextField fullWidth name="age" label="السن" margin="dense" value={form.age} onChange={handleChange} />
        <TextField fullWidth name="email" label="البريد الإلكتروني" margin="dense" value={form.email} onChange={handleChange} />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>إلغاء</Button>
        <Button onClick={handleSubmit} variant="contained">حفظ</Button>
      </DialogActions>
    </Dialog>
  );
}
