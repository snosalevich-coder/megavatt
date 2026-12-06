import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { CartProvider } from './context/CartContext'

import Header from './components/Header'
import Footer from './components/Footer'
import VisitTracker from './components/VisitTracker'

import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductPage from './pages/ProductPage'
import Cart from './pages/Cart'
import About from './pages/About'
import Contacts from './pages/Contacts'

import './App.css'

// При переходе на другую страницу прокручиваем окно наверх.
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    })
  }, [pathname])

  return null
}

function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <VisitTracker />
      <div className="app">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>

        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
