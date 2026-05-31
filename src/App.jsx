import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, X } from 'lucide-react';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-100 px-4 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-tight text-black">
          CLARITY GOODS
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/products" className="text-sm font-medium text-gray-600 hover:text-black">
            Shop All
          </Link>
          <Link to="/products?category=phone" className="text-sm font-medium text-gray-600 hover:text-black">
            Phone Accessories
          </Link>
          <Link to="/products?category=home" className="text-sm font-medium text-gray-600 hover:text-black">
            Home Organization
          </Link>
        </div>

        <div className="flex items-center space-x-5">
          <button className="text-gray-600 hover:text-black">
            <User size={20} />
          </button>
          <Link to="/cart" className="text-gray-600 hover:text-black relative">
            <ShoppingCart size={20} />
            <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
              0
            </span>
          </Link>
          <button className="md:hidden text-gray-600 hover:text-black">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8 px-4 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-xl font-bold mb-4">CLARITY GOODS</h3>
          <p className="text-gray-600 max-w-sm">
            Elevating your daily life through thoughtful design and curated essentials.
            Quality goods for the modern home.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4 uppercase text-xs tracking-widest">Shop</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/products?category=phone">Phone Accessories</Link></li>
            <li><Link to="/products?category=home">Home Organization</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4 uppercase text-xs tracking-widest">Support</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#">Shipping Policy</a></li>
            <li><a href="#">Returns & Exchanges</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-200 text-center text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} Clarity Goods. All rights reserved.</p>
      </div>
    </footer>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
