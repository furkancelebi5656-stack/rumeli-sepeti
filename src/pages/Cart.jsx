import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import Button from '../components/Button';

function Cart() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cart.length === 0) return;
    navigate('/siparis');
  };

  if (cart.length === 0) {
    return (
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '60px 20px',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '80px', marginBottom: '20px' }}>🛒</div>
        <h2 style={{ fontSize: '28px', marginBottom: '15px', color: '#333' }}>
          Sepetiniz Boş
        </h2>
        <p style={{ color: '#666', marginBottom: '30px', fontSize: '16px' }}>
          Sepetinize henüz ürün eklemediniz. Menüden ürün seçerek başlayabilirsiniz.
        </p>
        <Button onClick={() => navigate('/menu')}>
          Menüye Git
        </Button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px'
      }}>
        <h1 style={{ fontSize: '32px', color: '#333' }}>Sepetim</h1>
        <Button
          variant="outline"
          onClick={clearCart}
          style={{ padding: '10px 20px' }}
        >
          Sepeti Temizle
        </Button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '30px'
      }}
      className="cart-grid"
      >
        {/* Sepet Ürünleri */}
        <div>
          {cart.map(item => (
            <CartItem key={item.cartItemId} item={item} />
          ))}
        </div>

        {/* Sipariş Özeti */}
        <div>
          <CartSummary onCheckout={handleCheckout} />
        </div>
      </div>
    </div>
  );
}

export default Cart;
