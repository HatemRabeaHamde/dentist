import * as React from 'react';
import axios from 'axios';
import { useAlert } from '../CreateContext.js/AlertContext';
import {
  Button, TextField, Dialog, DialogActions,
  DialogContent, DialogTitle
} from '@mui/material';

export default function EditBook({ booking, open, handleClose, onUpdated, token }) {
  const showAlert = useAlert();
  const [form, setForm] = React.useState({
    address: '', description: '', phone: ''
  });

  React.useEffect(() => {
    if (booking) {
      setForm({
        address: booking.address || '',
        description: booking.description || '',
        phone: booking.phone || ''
      });
    }
  }, [booking]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`https://dentist.araby-thanwy.online/api/books/${booking.id}`, form, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    })
    .then(() => {
      showAlert("تم تعديل الحجز بنجاح", 'success');
      onUpdated();
      handleClose();
    })
    .catch(() => {
      showAlert("حدث خطأ أثناء تعديل الحجز", 'error');
    });
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <form onSubmit={handleSubmit}>
        <DialogTitle>تعديل بيانات الحجز</DialogTitle>
        <DialogContent>
          <TextField autoFocus margin="dense" name="address" label="العنوان" fullWidth value={form.address} onChange={handleChange} />
          <TextField margin="dense" name="description" label="الأعراض" fullWidth value={form.description} onChange={handleChange} />
          <TextField margin="dense" name="phone" label="رقم الهاتف" fullWidth value={form.phone} onChange={handleChange} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>إلغاء</Button>
          <Button type="submit" variant="contained">تعديل</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
  