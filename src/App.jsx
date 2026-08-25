import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import ScheduleSection from './sections/ScheduleSection'
import MenuSection from './sections/MenuSection'
import About from './sections/About'
import Contact from './sections/Contact'

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <main>
        <Hero />
        <ScheduleSection />
        <MenuSection />
        <About />
        <Contact />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingWhatsApp />
    </CartProvider>
  )
}
