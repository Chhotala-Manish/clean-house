import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Services from '../pages/Services'
import Booking from '../pages/Booking'
import ThankYou from '../pages/ThankYou'
import Navbar from '../components/layout/Navbar'

const AppRoutes = () => {
  return (
    <BrowserRouter>
       <Navbar /> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/thank-you" element={<ThankYou />} />
        </Routes>
      {/* </Layout> */}
    </BrowserRouter>
  )
}

export default AppRoutes