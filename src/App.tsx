import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'

import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Collections from './pages/Collections'
import SizesPrices from './pages/SizesPrices'
import SpecialOffers from './pages/SpecialOffers'
import Wholesale from './pages/Wholesale'
import CustomBlends from './pages/CustomBlends'
import AboutUs from './pages/AboutUs'
import ContactDelivery from './pages/ContactDelivery'
import OrderReview from './pages/OrderReview'
import NotFound from './pages/NotFound'

/** Reset scroll on page changes and scroll to in-page anchors (e.g. /contact#faq). */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

const rawBase = import.meta.env.BASE_URL || '/'
const basename = rawBase === '/' ? '/' : rawBase.replace(/\/+$/, '')

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/fragrance/:productId" element={<ProductDetail />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/sizes-prices" element={<SizesPrices />} />
        <Route path="/offers" element={<SpecialOffers />} />
        <Route path="/custom-blends" element={<CustomBlends />} />
        <Route path="/wholesale" element={<Wholesale />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactDelivery />} />
        <Route path="/order" element={<OrderReview />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
