import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import LandingPage from '@/pages/LandingPage'
import React from 'react'
import { Route, Routes } from 'react-router'

export default function LandingPagesRoute() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}
