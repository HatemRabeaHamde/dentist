import CustomNavbar from '../compontets/Navbar';
import circle from '../imgs/Rectangle 692 (1).png'
import img1 from '../imgs/image 1 (1).png'
import snan from '../imgs/Group 93.png'

import { Accordion } from 'react-bootstrap';
import { FaTooth, FaTeeth, FaToothbrush, FaTeethOpen, FaTeethWhitening } from 'react-icons/fa';
import img2 from '../imgs/Group 107.png'
import img3 from '../imgs/cavity@2x.png'

import img4 from '../imgs/tooth-shine.png'
import img5 from '../imgs/crown-alt.png'
import img6 from '../imgs/golden-crown.png'
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import CallIcon from '@mui/icons-material/Call';
//////////////////////////
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
/////////////////////////////////////////////////
import * as React from 'react';


///////////////////////////////////////
import { FaLocationDot } from "react-icons/fa6";
import ReplayCard from '../compontets/ReaplayCard';
import FooterShow from '../compontets/Footer';
import { Link } from 'react-router-dom';



export default function HomePage() {
  return (
    <div style={{backgroundColor:'#D4E4F4'}} className="w-100 m-0 p-0">
      <CustomNavbar />
      {/***************************************** */}
       <Container fluid >
         <Row  xs={12}>
         <Col xs={12} sm={5}>
               <div
                 style={{
                   display: 'flex',
                   position: 'relative',
                   justifyContent: 'center',
                   alignItems: 'center',
                   overflow:'hidden'
                 }}
               >
                 <img
                   src={img1}
                   style={{
                     width: '75%',
                     margin: '30px 10vh',
                     zIndex:'1'
                   }}
                 />              
                 <img
                   src={circle}
                   style={{
                     width: '103%',
                     margin: '30px 10vh',
                     position: 'absolute',
                     
                   }}
                 />
               </div>
             </Col>
             <Col xs={12} sm={7} style={{ display:'flex', textAlign:'start', flexDirection:"column", padding:'50px', justifyContent:'space-between'}}>
              <h6>في أسنان النخبة </h6>
              <h1>تجربة ممتازة <span style={{color:'#2977D5'}}>لطب الأسنان</span></h1>
              <p>في موقعنا الرسمي يمكنك الحجز والاستعلام و الاستفسار عن كل شيء في عيادات الاسنان ويمكنك التواصل معنا في البريد الالكتروني</p>
              <div>
              <Link to="/booking" style={{ textDecoration: 'none' }}>
              <Button variant="primary">خذ دورك</Button>
              </Link>
              <Button variant="link">خدماتنا</Button>
              </div>
            </Col>
        </Row>
        {/****************************************************************************************************************************** */}
        <Row xs={12} style={{display:'flex' , justifyContent:'space-around', backgroundColor:'#fff'}}>
            <Col xs={12} sm={3} style={{ display:'flex' , flexDirection:'column' , alignItems:'start' , justifyContent:'center' , padding:"30px"}}>
            <div style={{display:'flex' , justifyContent:'space-around'}}>
            <FaLocationDot style={{fontSize:'30px', marginRight:'5px'}}  />
            <h4>عنوان</h4>
            </div>
            <h5>المنيا امام محطه القطار</h5>
            <h6>عماره خالد خميس الدور الثالث </h6>
            </Col>
            <Col xs={12} sm={3} style={{ display:'flex' , flexDirection:'column' , alignItems:'start' , justifyContent:'center' , padding:"30px"}}>
            <div style={{display:'flex' , justifyContent:'space-around'}}>
            <MailOutlineIcon style={{fontSize:'30px', marginRight:'5px'}}  />
            <h4>بريد إلكتروني</h4>
            </div>
            <h5>info@tudentista.com.ar</h5>
            <h6>info@tudentista.com.ar</h6>
            </Col>
            <Col xs={12} sm={3} style={{ display:'flex' , flexDirection:'column' , alignItems:'start' , justifyContent:'center' , padding:"30px"}}>
            <div style={{display:'flex' , justifyContent:'space-around'}}>
            <CallIcon style={{fontSize:'30px', marginRight:'5px'}}  />
            <h4>الهواتف</h4>
            </div>
            <h5>351 7608XXX</h5>
            <h6>3541 7825XXX</h6>
            </Col>
        </Row>
        {/********************************************************************************************** */}
        <div style={{padding:'30px'}}>
            <p style={{color:'#2977D5', marginLeft:'5px'}}>التخصصات </p>
            <h1 style={{fontWeight:'600'}}>خدماتنا المتاحه</h1>
        </div>
        <Row style={{display:'flex' , alignItems:'center', justifyContent:'space-around'}}>
          <Col lg={3} md={6} sm={10} style={{ margin:'10px 5px'}}>
          <div style={{
              width: '40vh',
              height: '40vh',
              textAlign: 'start',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-around',
              fontSize: '10px',
              padding: '10px',
              borderRadius: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.8)', // أبيض شفاف
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',    // ظل ناعم
              alignItems: 'start',
              margin: 'auto',
              color:'#2977D5'
            }}>
            <img src={snan} />
            <h1>الغرسات</h1>
            <p style={{color:'black'}}>تُزرع غرسات الأسنان جراحيًا في عظم الفك وتكون بديلاً عن جذور الأسنان المفقودة. ونظرًا إلى أن التيتانيوم الموجود في غرسات الأسنان يندمج مع عظم الفك، فإنها لن تنزلق أو تُحدث ضوضاء أو تُسبب تلفًا في العظم كما قد يحدث في حال الجسور السنية الثابتة أو أطقم الأسنان الاصطناعية. ولا يمكن أن تتسوس المواد مثل الأسنان الطبيعية</p>
            <Button variant="link">{"اللينك -->"}</Button>
            
          </div>
          </Col>
          <Col lg={3} md={6} sm={10} style={{ margin:'10px 5px'}}>
          <div style={{
              width: '40vh',
              height: '40vh',
              textAlign: 'start',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-around',
              fontSize: '10px',
              padding: '10px',
              borderRadius: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.8)', // أبيض شفاف
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',    // ظل ناعم
              alignItems: 'start',
              margin: 'auto',
              color:'#2977D5'
            }}>
            <img src={img2} />
            <h1>تقويم الأسنان</h1>
            <p style={{color:'black'}}>يوفر تقويم الأسنان باستخدام الأقواس الخزفية مظهرًا جماليًا أكثر أناقة مقارنة بالأقواس المعدنية. النتائج فيما يتعلق بمحاذاة الأسنان مماثلة للبديل المذكور. خيار مثالي لأولئك الذين يتطلعون إلى الاهتمام بجمالياتهم وميزانيتهم.</p>
            <Button variant="link">{"اللينك -->"}</Button>
            
          </div>
          </Col>
          <Col lg={3} md={6} sm={10} style={{ margin:'10px 5px'}}>
          <div style={{
              width: '40vh',
              height: '40vh',
              textAlign: 'start',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-around',
              fontSize: '10px',
              padding: '10px',
              borderRadius: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.8)', // أبيض شفاف
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',    // ظل ناعم
              alignItems: 'start',
              margin: 'auto',
              color:'#2977D5'
            }}>
            <img src={img2} />
            <h1>الغرسات</h1>
            <p style={{color:'black'}}>تعتبر زراعة الأسنان بديلاً صناعياً للأسنان وجذورها. عادةً ما يتم تركيب الغرسات عن طريق الخيوط، وتتمتع بمظهر وملمس مماثل للأسنان الطبيعية، وبالتالي تحقيق قدر أكبر من الراحة والأمان والثقة في استخدامها مقارنة بالطرق الأخرى.</p>
            <Button variant="link">{"اللينك -->"}</Button>
            
          </div>
          </Col>
          <Col lg={3} md={6} sm={10} style={{ margin:'10px 5px'}}>
          <div style={{
              width: '40vh',
              height: '40vh',
              textAlign: 'start',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-around',
              fontSize: '10px',
              padding: '10px',
              borderRadius: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.8)', // أبيض شفاف
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',    // ظل ناعم
              alignItems: 'start',
              margin: 'auto',
              color:'#2977D5'
            }}>
            <img src={img4} />
            <h1>الغرسات</h1>
            <p style={{color:'black'}}>تعتبر زراعة الأسنان بديلاً صناعياً للأسنان وجذورها. عادةً ما يتم تركيب الغرسات عن طريق الخيوط، وتتمتع بمظهر وملمس مماثل للأسنان الطبيعية، وبالتالي تحقيق قدر أكبر من الراحة والأمان والثقة في استخدامها مقارنة بالطرق الأخرى.</p>
            <Button variant="link">{"اللينك -->"}</Button>
            
          </div>
          </Col>
          <Col lg={3} md={6} sm={10} style={{ margin:'10px 5px'}}>
          <div style={{
              width: '40vh',
              height: '40vh',
              textAlign: 'start',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-around',
              fontSize: '10px',
              padding: '10px',
              borderRadius: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.8)', // أبيض شفاف
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',    // ظل ناعم
              alignItems: 'start',
              margin: 'auto',
              color:'#2977D5'
            }}>
            <img src={img5} />
            <h1>الغرسات</h1>
            <p style={{color:'black'}}>تعتبر زراعة الأسنان بديلاً صناعياً للأسنان وجذورها. عادةً ما يتم تركيب الغرسات عن طريق الخيوط، وتتمتع بمظهر وملمس مماثل للأسنان الطبيعية، وبالتالي تحقيق قدر أكبر من الراحة والأمان والثقة في استخدامها مقارنة بالطرق الأخرى.</p>
            <Button variant="link">{"اللينك -->"}</Button>
            
          </div>
          </Col>
          <Col lg={3} md={6} sm={10} style={{ margin:'10px 5px'}}>
          <div style={{
              width: '40vh',
              height: '40vh',
              textAlign: 'start',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-around',
              fontSize: '10px',
              padding: '10px',
              borderRadius: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.8)', // أبيض شفاف
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',    // ظل ناعم
              alignItems: 'start',
              margin: 'auto',
              color:'#2977D5'
            }}>
            <img src={img6} />
            <h1>الغرسات</h1>
            <p style={{color:'black'}}>تعتبر زراعة الأسنان بديلاً صناعياً للأسنان وجذورها. عادةً ما يتم تركيب الغرسات عن طريق الخيوط، وتتمتع بمظهر وملمس مماثل للأسنان الطبيعية، وبالتالي تحقيق قدر أكبر من الراحة والأمان والثقة في استخدامها مقارنة بالطرق الأخرى.</p>
            <Button variant="link">{"اللينك -->"}</Button>
            
          </div>
          </Col>
          
        </Row>
        {/******************************************************************************* */}
        <div style={{textAlign:'center' , margin:'20px 0'}}> 
          <p>شهادات العملاء</p>
          <h1>شهادات العملاء الاكثر تقيما</h1>
        </div>

        <Row style={{
          display:'flex',
          justifyContent:'space-around'
        }}>
        <ReplayCard/>
        </Row>
        <Row style={{width:'70%', margin:'20px auto'}}>
        <Accordion defaultActiveKey="0" className="dental-accordion">
      <Accordion.Item eventKey="0" className="mb-2">
        <Accordion.Header>
          <div className="d-flex align-items-center">
            <FaTooth className="me-2 dental-icon" />
            <span className="fw-bold">العناية الأساسية بالأسنان</span>
          </div>
        </Accordion.Header>
        <Accordion.Body>
          <div className="dental-care-content">
            <h5 className="text-primary">الروتين اليومي للعناية:</h5>
            <ul className="dental-list">
              <li>استخدم فرشاة أسنان ناعمة الشعيرات ومعجون أسنان يحتوي على الفلورايد</li>
              <li>اغسل أسنانك لمدة دقيقتين مرتين يومياً (صباحاً وقبل النوم)</li>
              <li>استخدم الخيط الطبي مرة يومياً لتنظيف المناطق بين الأسنان</li>
              <li>استخدم غسول الفم المضاد للبكتيريا حسب توجيهات طبيب الأسنان</li>
            </ul>
            
            <div className="alert alert-warning mt-3">
              <strong>تنبيه:</strong> تجنب تفريش الأسنان بقوة لتجنب تآكل المينا وانحسار اللثة
            </div>
          </div>
        </Accordion.Body>
      </Accordion.Item>

      <Accordion.Item eventKey="1" className="mb-2">
        <Accordion.Header>
          <div className="d-flex align-items-center">
            <FaTeethOpen className="me-2 dental-icon" />
            <span className="fw-bold">مشاكل الأسنان الشائعة</span>
          </div>
        </Accordion.Header>
        <Accordion.Body>
          <div className="dental-problems">
            <div className="row">
              <div className="col-md-6 mb-3">
                <div className="problem-card p-3">
                  <h6 className="text-danger">🔴 تسوس الأسنان</h6>
                  <p>يحدث عندما تفرز البكتيريا أحماضاً تتلف طبقة المينا. الوقاية بالتنظيف المنتظم وتقليل السكريات.</p>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="problem-card p-3">
                  <h6 className="text-danger">🔴 التهاب اللثة</h6>
                  <p>مرحلة مبكرة من أمراض اللثة تسبب الاحمرار والتورم والنزيف. العلاج بتنظيف الأسنان المحترف.</p>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="problem-card p-3">
                  <h6 className="text-danger">🔴 حساسية الأسنان</h6>
                  <p>ألم حاد عند تناول أطعمة أو مشروبات ساخنة/باردة. قد ينتج عن انحسار اللثة أو تآكل المينا.</p>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="problem-card p-3">
                  <h6 className="text-danger">🔴 رائحة الفم الكريهة</h6>
                  <p>تنتج عن جفاف الفم أو بقايا الطعام أو التدخين. العلاج بتحسين نظافة الفم وزيارة الطبيب.</p>
                </div>
              </div>
            </div>
          </div>
        </Accordion.Body>
      </Accordion.Item>

      <Accordion.Item eventKey="2" className="mb-2">
        <Accordion.Header>
          <div className="d-flex align-items-center">
          <FaTooth className="me-2 dental-icon" />
            <span className="fw-bold">العلاجات التجميلية</span>
          </div>
        </Accordion.Header>
        <Accordion.Body>
          <div className="cosmetic-treatments">
            <div className="treatment-item mb-3">
              <h5 className="text-primary">💎 تبييض الأسنان</h5>
              <p>إجراء تجميلي آمن يعيد بياض الأسنان باستخدام مواد التبييض تحت إشراف طبي.</p>
            </div>
            <div className="treatment-item mb-3">
              <h5 className="text-primary">🦷 القشور الخزفية (Veneers)</h5>
              <p>قشور رقيقة توضع على السطح الأمامي للأسنان لتحسين الشكل واللون.</p>
            </div>
            <div className="treatment-item">
              <h5 className="text-primary">🌟 تقويم الأسنان</h5>
              <p>يصحح إطباق الأسنان ويعالج التزاحم لتحسين الوظيفة والمظهر.</p>
            </div>
          </div>
        </Accordion.Body>
      </Accordion.Item>

      <Accordion.Item eventKey="3">
        <Accordion.Header>
          <div className="d-flex align-items-center">
            <FaTeeth className="me-2 dental-icon" />
            <span className="fw-bold">نصائح غذائية لصحة الفم</span>
          </div>
        </Accordion.Header>
        <Accordion.Body>
          <div className="nutrition-tips">
            <div className="row">
              <div className="col-md-6">
                <div className="good-foods p-3 mb-3">
                  <h5 className="text-success">🍎 أطعمة مفيدة:</h5>
                  <ul>
                    <li>منتجات الألبان (غنية بالكالسيوم)</li>
                    <li>الخضروات الورقية (مصدر للمعادن)</li>
                    <li>التفاح والجزر (تنظف الأسنان طبيعياً)</li>
                    <li>المكسرات (تحتوي على معادن تقوي الأسنان)</li>
                  </ul>
                </div>
              </div>
              <div className="col-md-6">
                <div className="bad-foods p-3 mb-3">
                  <h5 className="text-danger">🚫 أطعمة ضارة:</h5>
                  <ul>
                    <li>الحلويات اللزجة (تسبب التسوس)</li>
                    <li>المشروبات الغازية (تحتوي على أحماض)</li>
                    <li>القهوة والشاي (تسبب التصبغات)</li>
                    <li>المشروبات الحمضية (تؤدي لتآكل المينا)</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="hydration-tip p-3 bg-light rounded">
              <h5 className="text-info">💧 نصيحة مهمة:</h5>
              <p>اشرب الماء بكميات كافية طوال اليوم للمحافظة على رطوبة الفم وإزالة بقايا الطعام.</p>
            </div>
          </div>
        </Accordion.Body>
      </Accordion.Item>

      <style jsx>{`
        .dental-accordion {
          direction: rtl;
          text-align: right;
        }
        .dental-icon {
          color: #3498db;
          font-size: 1.2rem;
        }
        .dental-list {
          padding-right: 20px;
        }
        .dental-list li {
          margin-bottom: 10px;
          position: relative;
        }
        .dental-list li:before {
          content: "•";
          color: #3498db;
          font-weight: bold;
          display: inline-block;
          width: 1em;
          margin-right: -1em;
        }
        .problem-card {
          background: #f8f9fa;
          border-radius: 8px;
          border-right: 3px solid #e74c3c;
          height: 100%;
        }
        .good-foods {
          background: #e8f5e9;
          border-radius: 8px;
          border-right: 3px solid #2ecc71;
        }
        .bad-foods {
          background: #ffebee;
          border-radius: 8px;
          border-right: 3px solid #e74c3c;
        }
        .treatment-item {
          padding: 15px;
          background: #f0f7fd;
          border-radius: 8px;
          border-right: 3px solid #3498db;
        }
        .accordion-button:not(.collapsed) {
          background-color: #f0f7fd;
          color: #2c3e50;
        }
        .accordion-button:focus {
          box-shadow: none;
        }
      `}</style>
    </Accordion>
        </Row>
        {/******************************************************************** */}
        <FooterShow />
      </Container>
    </div>
  );
}
