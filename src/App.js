import './App.css';
import Slider from "./AccountProject/slider";
import Header from './AccountProject/header';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Main from './AccountProject/main';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Dashboard from './AccountProject/dashboard';
import Addincome from './AccountProject/Addincome';
import Login from './AccountProject/login';
import Learn from './learn/autocomplate';
import Product from './learn/product';
import Registration from './AccountProject/Register';
import Userdashboard from './AccountProject/userdashboard';


import Tourheader from './Tour/header';
import Inserthotel from './Tour/inserthotel';
import Filterd from './Tour/filterhotel';
import TourLogin from './Tour/TourLogin';
import TourRegister from './Tour/Tourregister';
import {getAuth,onAuthStateChanged} from 'firebase/auth';
import {app} from './Tour/firebase';
import { useState,useEffect } from 'react';
import PaymentHotel from './Tour/PaymentHotel';
import AddReview from './Tour/AddReview';

const auth = getAuth(app);

// function App(){

//   const [logguser,setlogguser] = useState(null);
//   const [check,setcheck] = useState(true);

//   useEffect(()=>{
//     const unsubscribe = onAuthStateChanged(auth,(currentuser)=>{
//       setlogguser(currentuser);
//       setcheck(false);
//     })
//     return () => unsubscribe();
//   },[])


//   return(
//     <div>
//       <BrowserRouter>
//           <Routes>
//             <Route path='/' element={ logguser ? <Navigate to="/main" /> : <TourRegister/>}/>
//             <Route path='/login' element={ logguser ? <Navigate to="/main"/> : <TourLogin/>}/>
//             <Route path='/main' element={<Tourheader/>} />
//             <Route path='/insert' element={<Inserthotel/>} />
//             <Route path='/filter' element={<Filterd/>} />
//             <Route path='/payment' element={<PaymentHotel />}/>
//             <Route path='/review' element={<AddReview />}/>
//           </Routes>
//       </BrowserRouter>
//     </div>
//   )
// }



function AppContent() {
  const location = useLocation();
  const isauthpage = location.pathname === '/' || location.pathname === '/register';

  return (
    <div className="App">
      <div className='row'>
        {!isauthpage && (
          <div className='col-xl-2 slider-main'>
            <Slider />
          </div>
        )}
        {/* <div className={isLoginPage ? 'col-12' : 'col-lg-12 col-xl-10'}> */}
        <div className={isauthpage ? "col-12" : "col-lg-12 col-xl-10"}>
          {!isauthpage && <Header />}
          <div className='row'>
            <div className='col'>
              <Routes>
                {/* <Route path='/' element={<Navigate to="/register"/>}/> */}
                <Route path='/register' element={<Registration/>}/>
                <Route path='/' element={<Login />} />
                <Route path='/dashboard' element={<Dashboard />} />
                <Route path='/account' element={<Main />} />
                <Route path='/display' element={<Addincome />} />
                <Route path='/product' element={ <Product />}/>
                <Route path='/userdashboard' element={<Userdashboard />}/>
              </Routes>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
 }

export default App;


