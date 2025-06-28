// import React, { useState } from 'react';
// import Card from '@mui/material/Card';
// import CardContent from '@mui/material/CardContent';
// import Typography from '@mui/material/Typography';
// import { Box, Button, Dialog, DialogActions, DialogTitle } from '@mui/material';
// import { useAlert } from '../context/AlertContext';

// export default function ShowBooking({ booking, onCancel }) {
//   const [openDialog, setOpenDialog] = useState(false);
//   const showAlert = useAlert();

//   const formatDate = (dateString) => {
//     if (!dateString) return 'غير محدد';
//     try {
//       const options = { year: 'numeric', month: 'long', day: 'numeric' };
//       return new Date(dateString).toLocaleDateString('ar-EG', options);
//     } catch {
//       return dateString;
//     }
//   };

//   return (
//     <Box display="flex" justifyContent="center" my={2}>
//       <Card sx={{ 
//         width: '100%', 
//         maxWidth: 800,
//         bgcolor: '#f5f5f5', 
//         direction: 'rtl', 
//         boxShadow: 3, 
//         borderRadius: 3 
//       }}>
//         <CardContent>
//           <Typography variant="h5" gutterBottom>
//             المريض: {booking.user?.name || booking.name || 'غير معروف'}
//           </Typography>
          
//           <Typography variant="body1" color="text.secondary" gutterBottom>
//             تاريخ الحجز: {formatDate(booking.date)}
//           </Typography>
          
//           <Typography variant="body1" color="text.secondary" gutterBottom>
//             الوقت: {booking.time || 'غير محدد'}
//           </Typography>
          
//           <Typography variant="body1" color="text.secondary" gutterBottom>
//             الأعراض: {booking.description || 'لم يتم تحديد أعراض'}
//           </Typography>
          
//           <Typography variant="body1" color="text.secondary" gutterBottom>
//             رقم الهاتف: {booking.phone || booking.user?.phone || 'غير متاح'}
//           </Typography>
          
//           <Typography variant="body1" color="text.secondary" gutterBottom>
//             العنوان: {booking.address || booking.user?.address || 'غير متاح'}
//           </Typography>

//           <Box mt={3} display="flex" justifyContent="flex-start" gap={1}>
//             <Button 
//               variant="contained" 
//               color="error" 
//               onClick={() => setOpenDialog(true)}
//               sx={{
//                 backgroundColor: '#ff4444',
//                 '&:hover': { backgroundColor: '#cc0000' }
//               }}
//             >
//               إلغاء الحجز
//             </Button>
//           </Box>
//         </CardContent>
//       </Card>

//       <Dialog 
//         open={openDialog} 
//         onClose={() => setOpenDialog(false)}
//         PaperProps={{
//           sx: {
//             borderRadius: '12px',
//             padding: '20px',
//             direction: 'rtl'
//           }
//         }}
//       >
//         <DialogTitle>هل أنت متأكد من إلغاء هذا الحجز؟</DialogTitle>
//         <DialogActions sx={{ justifyContent: 'center' }}>
//           <Button 
//             onClick={() => setOpenDialog(false)} 
//             color="primary"
//             variant="outlined"
//             sx={{ margin: '0 10px' }}
//           >
//             تراجع
//           </Button>
//           <Button 
//             onClick={() => {
//               onCancel(booking.id);
//               setOpenDialog(false);
//             }} 
//             color="error"
//             variant="contained"
//             sx={{ margin: '0 10px' }}
//           >
//             تأكيد الإلغاء
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// }