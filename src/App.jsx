import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CatalogPage from './pages/CatalogPage';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import About from './pages/About';
import Contacts from './pages/Contacts';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog.html" element={<CatalogPage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/about.html" element={<About />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts.html" element={<Contacts />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/catalog/:id.html" element={<ProductDetails />} />
        <Route path="/catalog/:id" element={<ProductDetails />} />
        <Route path="/cart.html" element={<Cart />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/404.html" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
