import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPages from './routes/LandingPagesRoute'
import LandingPagesRoute from './routes/LandingPagesRoute'
import { Toaster } from 'sonner'
import Signup from './pages/SignUp'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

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
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App