import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import Equipment from './pages/Equipment'
import Booking from './pages/Booking'
import Fertilizer from './pages/Fertilizer'
import FertilizerBooking from './pages/FertilizerBooking'
import Feedback from './pages/Feedback'
import Account from './pages/Account'
import ForgotPassword from './pages/ForgotPassword'
import Admin from './pages/Admin'

function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/register"   element={<Register />} />
          <Route path="/login"      element={<Login />} />
          <Route path="/equipment"  element={<Equipment />} />
          <Route path="/booking"    element={<Booking />} />
          <Route path="/fertilizer" element={<Fertilizer />} />
          <Route path="/fertilizer-booking" element={<FertilizerBooking />} />
          <Route path="/feedback"   element={<Feedback />} />
          <Route path="/account"    element={<Account />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/admin"         element={<Admin />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
