import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import LandingPage from '@/pages/LandingPage'
import React from 'react'
import { Route, Routes } from 'react-router'

export default function LandingPagesRoute() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
      </Routes>
      <Footer />
    </>
  )
}
