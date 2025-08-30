import React from 'react'
import SearchButton from './Components/SearchButton';
import Home from './Page/Home';
import Navbar from './Components/Navbar';
import { Route, Routes } from 'react-router-dom';
import Footer from './Components/Footer';
import About from './Page/About';
import Order from './Page/Order';
import Reservation from './Page/Reservation';
import Contact from './Page/Contact';


const App = () => {
  return (
    <div>

      <Navbar/>
      <Routes>
       <Route path='/' element={<Home/>}/>
       <Route path='/about' element={<About/>}/>
       <Route path='/order' element={<Order/>}/>
       <Route path='/reserve' element={<Reservation/>}/>
         <Route path='/contact' element={<Contact/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
