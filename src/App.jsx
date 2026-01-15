import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import MyOrders from './pages/MyOrders';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/urun/:id" element={<ProductDetail />} />
        <Route path="/sepet" element={<Cart />} />
        <Route path="/siparis" element={<Checkout />} />
        <Route path="/siparis-onay" element={<OrderConfirmation />} />
        <Route path="/siparislerim" element={<MyOrders />} />
        <Route path="*" element={
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <h2>404 - Sayfa Bulunamadı</h2>
            <p>Aradığınız sayfa mevcut değil.</p>
          </div>
        } />
      </Routes>
    </Layout>
  );
}

export default App;
