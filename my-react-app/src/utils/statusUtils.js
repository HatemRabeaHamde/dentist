// src/utils/statusUtils.js
export const getStatusLabel = (status) => {
    const statusMap = {
      approved: 'مقبول',
      rejected: 'مرفوض',
      completed: 'مكتمل',
      pending: 'قيد الانتظار'
    };
    return statusMap[status] || status;
  };
  
  export const getStatusColor = (status) => {
    const colorMap = {
      approved: 'success',
      rejected: 'error',
      completed: 'primary',
      pending: 'warning'
    };
    return colorMap[status] || 'default';
  };