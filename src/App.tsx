import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPagesRoute from './routes/LandingPagesRoute'
import { Toaster } from 'sonner'
import Signup from './pages/SignUp'
import Login from './pages/Login'
import DashboardRoute from './routes/DashboardRoute'

function App() {
  return (
    <>
      <Toaster 
        position="top-right"
        richColors
        closeButton
        duration={4000}
      />
      
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<LandingPagesRoute />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard/*" element={<DashboardRoute />} />
        
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App