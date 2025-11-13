import React from 'react'
import Navbar from './Component/Navbar'
import Home from './Component/Home'
import Profile from './Component/Profile'
import Trusted from './Component/Trusted'
import About from './Component/About'
import Services from './Component/Services'
import ContactUs from './Component/ContactUs'

function App() {
  return (
    <div>
        <Navbar/>
        <Home/>
        <Profile/>
        <Trusted/>
        <About/>
        <Services/>
        <ContactUs/>
        
    </div>
  )
}

export default App