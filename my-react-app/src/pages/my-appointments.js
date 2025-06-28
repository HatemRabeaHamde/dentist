import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip } from '@mui/material';
import axios from 'axios';
import { useAlert } from '../CreateContext.js/AlertContext';

const statusColors = {
  pending: { color: '#FFA500', label: 'قيد الانتظار' },
  approved: { color: '#4CAF50', label: 'مقبول' },
  rejected: { color: '#F44336', label: 'مرفوض' },
  completed: { color: '#2196F3', label: 'مكتمل' }
};

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const showAlert = useAlert();

  useEffect(() => {
    const token = localStorage.getItem('token');
    
    axios.get('https://dentist.araby-thanwy.online/api/user/appointments', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setAppointments(res.data.appointments);
    })
    .catch(err => {
      showAlert('فشل في تحميل المواعيد', 'error');
      console.error(err);
    })
    .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ marginBottom: '20px' }}>مواعيدي</h2>
      
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>الطبيب</TableCell>
              <TableCell>التخصص</TableCell>
              <TableCell>التاريخ</TableCell>
              <TableCell>الحالة</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {appointments.map(app => (
              <TableRow key={app.id}>
                <TableCell>{app.doctor.name}</TableCell>
                <TableCell>{app.doctor_specialization}</TableCell>
                <TableCell>{new Date(app.date).toLocaleDateString('ar-EG')}</TableCell>
                <TableCell>
                  <Chip 
                    label={statusColors[app.status].label}
                    style={{ backgroundColor: statusColors[app.status].color, color: 'white' }}
                  />
                  {app.status === 'rejected' && app.rejection_reason && (
                    <div style={{ fontSize: '0.8rem', color: '#F44336', marginTop: '5px' }}>
                      سبب الرفض: {app.rejection_reason}
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}