import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPages from './routes/LandingPagesRoute'
import LandingPagesRoute from './routes/LandingPagesRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<LandingPagesRoute />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App