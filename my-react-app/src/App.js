import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/Home';
import RegisterPage from './pages/RegisterPage';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import LoginPage from './pages/LoginPage';
import AlertProvider from './CreateContext.js/AlertContext';
import BookingPage from './pages/Bookink';
import ProfilePage from './pages/ProfilePage';
import ProfileAdmin from './pages/ProfileAdmin';
import AddDoctors from './pages/AddDoctors';
import ProfileDotor from './pages/ProfileDoctor';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import MedicalTeam from './pages/MedicalTeam';
import ContactUs from './pages/contactus';
import TermsOfService from './pages/terms';
import PrivacyPolicy from './pages/privacy';
import InquiryPage from './pages/InquiryPage';
import Contact from './pages/contact';
import PrescriptionPage from './pages/PrescriptionPage';
import MyAppointments from './pages/my-appointments';
import Blog from './pages/Blog';
import CreateBlogPost from './pages/post';
import BlogDetails from './pages/blogsdet';
import Banners from './pages/Banners';
import { Info } from '@mui/icons-material';

const theme = createTheme({
  typography: {
    fontFamily: 'Cairo, sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AlertProvider>
    <div className="App">
      <BrowserRouter>
      <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/RegisterPage' element={<RegisterPage/>}/> 
      <Route path='/loginPage' element={<LoginPage/>} />
      <Route path='/booking' element={<BookingPage />}/>
      <Route path='/profile' element={<ProfilePage />} />
      <Route path='/profileAdmin' element={<ProfileAdmin />} />\
      <Route path='adddoctor' element={<AddDoctors/>} />
      <Route path='/doctor-profile' element={<ProfileDotor />} />
      <Route path='/AboutUs'  element={<AboutUs />} />
      <Route path='/services' element={<Services />} />
      <Route path='/medicalteam' element={<MedicalTeam/>}/>
      <Route path='contactus' element={<ContactUs/>} />
      <Route path='/terms' element={<TermsOfService/>} />
      <Route path='/privacy' element={<PrivacyPolicy/>} />
      <Route path='/InquiryPage' element={<InquiryPage/>} />
      <Route path='/contact' element={<Contact/>} />
      <Route path='/PrescriptionPage' element={<PrescriptionPage/>} />
      <Route path='/my-appointments' element={<MyAppointments/>} />
      <Route path='/Blog' element={<Blog/>} />
      <Route path="/blog/:id" element={<BlogDetails/>} />
      <Route path='/CreateBlogPost' element={<CreateBlogPost/>} />
      <Route path='/Banners' element={<Banners/>} />
      <Route path='/info' element={<Info/>} />

      </Routes>
      </BrowserRouter>
    </div>
    </AlertProvider>
    </ThemeProvider>
  );
}

export default App;
