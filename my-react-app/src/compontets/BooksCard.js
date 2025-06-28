import React, { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { Box, Button, Dialog, DialogActions, DialogTitle } from '@mui/material';
import { useAlert } from '../CreateContext.js/AlertContext';

export default function BooksCard({ booking, onCancel, onEdit }) {
  const [openDialog, setOpenDialog] = useState(false);
  const showAlert = useAlert();

  const getDoctorName = () => {
    if (booking.doctor?.name) return booking.doctor.name;
    if (booking.doctor_name) return booking.doctor_name;
    return "دكتور أسنان"; // اسم افتراضي لو مفيش اسم
  };

  const getDoctorSpecialization = () => {
    if (booking.doctor?.specialization) return booking.doctor.specialization;
    if (booking.doctor_specified) return booking.doctor_specified;
    return "تخصص غير محدد";
  };

  const handleCancelBooking = (id) => {
    onCancel(id);
    setOpenDialog(false);
    showAlert("تم إلغاء الحجز بنجاح", 'success');
  };

  return (
    <Box display="flex" justifyContent="center" my={2}>
      <Card sx={{ width: '80vw', maxWidth: 600, bgcolor: '#f5f5f5', direction: 'rtl', boxShadow: 3, borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            الدكتور: {getDoctorName()}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            التخصص: {getDoctorSpecialization()}
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            العنوان: {booking.address}
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            الأعراض: {booking.description}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            رقم الهاتف: {booking.phone}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            تاريخ الحجز: {new Date(booking.date).toLocaleDateString()}
          </Typography>

          <Box mt={3} display="flex" justifyContent="flex-start" gap={1}>
            <Button variant="contained" color="error" onClick={() => setOpenDialog(true)}>إلغاء الحجز</Button>
            <Button variant="outlined" color="primary" onClick={() => onEdit(booking)}>تعديل الحجز</Button>
          </Box>
        </CardContent>
      </Card>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>هل أنت متأكد أنك تريد إلغاء الحجز؟</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} color="primary">إلغاء</Button>
          <Button onClick={() => handleCancelBooking(booking.id)} color="error">تأكيد الإلغاء</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
