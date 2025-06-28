import { createContext, useContext, useState } from "react";
import Alert from '@mui/material/Alert';

const AlertContext = createContext();


export const useAlert = () => useContext(AlertContext);

export default function AlertProvider({ children }) {
  const [alert, setAlert] = useState({
    showalert: true,
    title: '',
    variant: '',
  });

  function showAlert(title, variant = 'success') {
    setAlert({ showalert: true, title, variant });

    setTimeout(() => {
      setAlert({ showalert: false, title: '', variant: 'success' });
    }, 6000);
  }

  return (
    <AlertContext.Provider value={showAlert}>
      {alert.showalert && (
        <div style={{direction:'rtl' , position: 'fixed', top: 20, right: 20, zIndex: 9999, minWidth: '300px' }}>
          <Alert severity={alert.variant}>{alert.title}</Alert>
        </div>
      )}
      {children}
    </AlertContext.Provider>
  );
}
