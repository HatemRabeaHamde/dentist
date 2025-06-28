import Form from 'react-bootstrap/Form';
import Card from '@mui/material/Card';
import TextField from '@mui/material/TextField';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import CallIcon from '@mui/icons-material/Call';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import vector from '../imgs/Vector (1).png'
import FacebookIcon from '@mui/icons-material/Facebook';
import AlternateEmailIcon from '@mui/icons-material/AlternateEmail';
import InstagramIcon from '@mui/icons-material/Instagram';
export default function FooterShow(){
    return(
        <Row style={{height:'auto',background: 'linear-gradient(to top, rgba(90, 126, 163, 0.8), rgba(144, 184, 218, 0.9), rgba(212, 228, 244, 1))'}}>
          <Col xs={12} sm={6} style={{padding:'20px'}}>
          <Card variant="outlined" style={{
            width:'70%',
            backgroundColor:'#44C6E9',
            margin:'auto',
            height:'70vh',
            backgroundColor:'#689aa838',
            display:'flex',
            flexDirection:'column',
            direction:'ltr',
            alignItems:'start',
            justifyContent:'space-around',

          }}>
          <TextField  id="standard-basic" label="اسمك" variant="standard" style={{width:'80%' ,   margin:'0 10px'}} />
          <TextField id="standard-basic" label="الايميل" variant="standard" style={{width:'80%',   margin:'0 10px'}} />
          <TextField id="standard-basic" label="رقمك" variant="standard" style={{   width:'80%' ,   margin:'0 10px'}} />
          <TextField id="standard-basic" label="اكتب ما تريد" variant="standard" style={{width:'80%' , margin:'0 10px'}} />
          <Button variant="primary" style={{width:'60%' , margin:'0 10px'}}>ارسال</Button> 
          </Card>
          </Col>
          <Col xs={12} sm={6} >
           <div style={{padding:'10px' , display:'flex' , flexDirection:'column', alignItems:'start'}}>
            <div style={{display:"flex" , alignItems:'center' , padding:'10px'}}>
                <AlternateEmailIcon sx={{fontSize:'30px'}} />
                <h6 >اكتب لنا على البريد</h6>
            </div >
            <p style={{marginRight:'30px'}}>info@tudentista.com.ar</p>
           </div>
           <hr/>
           <div style={{padding:'10px' , display:'flex' , flexDirection:'column', alignItems:'start'}}>
            <div style={{display:"flex" , alignItems:'center' , padding:'10px'}}>
                <WhatsAppIcon sx={{fontSize:'30px'}} />
                <h6>الدردشة معنا</h6>
            </div >
            <p style={{marginRight:'30px'}}>+54 35176085XX</p>
           </div>
           <hr/>
           <div style={{padding:'10px' , display:'flex' , flexDirection:'column', alignItems:'start'}}>
            <div style={{display:"flex" , alignItems:'center' , padding:'10px'}}>
                <CallIcon sx={{fontSize:'30px'}} />
                <h6 >اتصل بنا</h6>
            </div >
            <p style={{marginRight:'30px'}}>0810 888 90XX</p>
           </div>
           <hr/>
           <div>
           <FacebookIcon style={{fontSize:'40px'}} />
           <InstagramIcon style={{fontSize:'40px'}} />
           <LinkedInIcon style={{fontSize:'40px'}} />
           </div>
          </Col>
          
        </Row>
    )
}