import React from 'react'
import {Route,Routes} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/layout/navbar/Navbar'
import Footer from './components/layout/Footer/Footer'
import GalleryPage from './pages/Gallery/Gallery'
import Register from './pages/Auth/Register'
import { Toaster } from './../node_modules/react-hot-toast/src/components/toaster';
import AllDoctors from './pages/Doctors/AllDoctors'
import Appointments from './pages/Doctors/Appointments'
import UserProfile from './pages/User/UserProfile'
import MyAppointments from './pages/User/MyAppointments'

const App = () => {
  return (
    <>
    {/* <h1 className=''>Doctor Appointment <i className="fa-solid fa-house"></i></h1> */}
    <Navbar/>
    <Toaster/>
    <Routes>
     <Route path='/' element={<Home/>}/>
     <Route path='/about' element={<About/>}/>
     <Route path='/contact' element={<Contact/>}/>
     <Route path='/gallery' element= {<GalleryPage/>}/>
     <Route path='/signup' element={<Register/>}/>
     <Route path='/doctors' element={<AllDoctors/>}/>
     <Route path='/doctors/:id' element={<Appointments/>}/>
     <Route path='/user/profile' element={<UserProfile/>}/>
     <Route path='/user/appointments' element={<MyAppointments/>}/>
     </Routes> 
    <Footer/>
    </>
  )
}

export default App