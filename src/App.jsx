
import React from 'react'
import { Routes,Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Contact from './pages/Contact.jsx';
import Hero from './components/Hero.jsx';
import Footer from './components/Footer.jsx'

function App(){

  return(
    <div className='min-h-screen flex flex-col'>
      <Navbar/>

      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/services' element={<Services/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
      </Routes>
      <Hero></Hero>
      <Footer></Footer>

    </div>

  )
}
export default App