import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Routes, Route } from 'react-router-dom';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Products } from '@/pages/Products';
import { Recipes } from '@/pages/Recipes';
import { Contact } from '@/pages/Contact';
import { Quality } from '@/pages/Quality';
import { Cart } from '@/pages/Cart';
import { Checkout } from '@/pages/Checkout';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased overflow-x-hidden flex flex-col">
      <Navbar />
      <main className="flex-grow pt-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/quality" element={<Quality />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
