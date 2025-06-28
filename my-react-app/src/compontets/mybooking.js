import React, { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { Box, Button, Dialog, DialogActions, DialogTitle, Chip } from '@mui/material';
import { useAlert } from '../CreateContext.js/AlertContext';

export default function BooksCard({ booking, onCancel, onEdit }) {
  const [openDialog, setOpenDialog] = useState(false);
  const showAlert = useAlert();

  const getPatientName = () => {
    if (booking.patient?.name) return booking.patient.name;
    if (booking.patient_name) return booking.patient_name;
    return "مريض غير معروف"; // اسم افتراضي لو مفيش اسم
  };

  const getPatientSymptoms = () => {
    return booking.symptoms || "لا توجد أعراض محددة"; // عرض الأعراض
  };

  const getPatientPhone = () => {
    return booking.patient?.phone || booking.phone || "غير معروف"; // رقم الهاتف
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
          {/* بيانات المريض */}
          <Typography variant="h5" gutterBottom>
            المريض: {getPatientName()}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            الأعراض: {getPatientSymptoms()}
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            العنوان: {booking.address || "غير محدد"}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            رقم الهاتف: {getPatientPhone()}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            تاريخ الحجز: {new Date(booking.date).toLocaleDateString()}
          </Typography>

          {/* حركات الإلغاء والتعديل */}
          <Box mt={3} display="flex" justifyContent="flex-start" gap={1}>
            <Button variant="contained" color="error" onClick={() => setOpenDialog(true)}>إلغاء الحجز</Button>
            <Button variant="outlined" color="primary" onClick={() => onEdit(booking)}>تعديل الحجز</Button>
          </Box>
        </CardContent>
      </Card>

      {/* Dialog لتأكيد الإلغاء */}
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
