import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { Box, Button } from '@mui/material';

export default function ShowDoctors({ doctors, handleDeleteDoctor }) {
  return (
    <Box display="flex" flexWrap="wrap" justifyContent="center">
      {doctors.map(doctor => (
        <Card
          key={doctor.id}
          sx={{
            width: '80vw',
            maxWidth: 600,
            bgcolor: '#f5f5f5',
            direction: 'rtl',
            boxShadow: 3,
            borderRadius: 3,
            margin: 2
          }}
        >
          <CardContent>
            <Typography variant="h5" gutterBottom>الدكتور: {doctor.name}</Typography>
            <Typography variant="body1" color="text.secondary" gutterBottom>العنوان: {doctor.address}</Typography>
            <Typography variant="body2" color="text.secondary">رقم الهاتف: {doctor.phone}</Typography>
            <Box mt={3} display="flex" justifyContent="flex-start" gap={1}>
              <Button variant="contained" color="error" onClick={() => handleDeleteDoctor(doctor.id)}>
                حذف الطبيب
              </Button>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
