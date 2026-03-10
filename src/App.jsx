import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import { CartProvider }  from './context/CartContext'
import { AuthProvider }  from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import Navbar      from './components/Navbar'
import Sidebar     from './components/Sidebar'
import CartDrawer  from './components/CartDrawer'
import Footer      from './components/Footer'
import ToastContainer from './components/Toast'
import Home     from './pages/Home'
import Login    from './pages/Login'
import Register from './pages/Register'
import Admin    from './pages/Admin'
import Orders   from './pages/Orders'

function AppShell() {
  const [cartOpen, setCartOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  return (
    <>
      <Navbar 
        onCartOpen={() => setCartOpen(true)} 
        onSidebarOpen={() => setSidebarOpen(true)}
      />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <div style={{ marginLeft: '260px', paddingTop: '64px', minHeight: '100vh' }}>
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin"    element={<Admin />} />
          <Route path="/orders"   element={<Orders />} />
        </Routes>
        <Footer />
      </div>
      <ToastContainer />
    </>
  )
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <CartProvider>
          <BrowserRouter>
            <AppShell />
          </BrowserRouter>
        </CartProvider>
      </ToastProvider>
    </AuthProvider>
  )
}

export default App
