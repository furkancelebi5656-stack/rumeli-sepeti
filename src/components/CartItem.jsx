import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import QuantitySelector from './QuantitySelector';

function CartItem({ item }) {
  const { updateQuantity, removeFromCart, calculateItemPrice } = useCart();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const itemPrice = calculateItemPrice(item);
  const unitPrice = itemPrice / item.quantity;

  return (
    <div style={{
      display: 'flex',
      gap: '15px',
      padding: '20px',
      border: '1px solid #e0e0e0',
      borderRadius: '12px',
      marginBottom: '15px',
      background: 'white'
    }}>
      <div style={{
        position: 'relative',
        width: '100px',
        height: '100px',
        background: '#f0f0f0',
        borderRadius: '8px',
        overflow: 'hidden',
        flexShrink: 0
      }}>
        {!imageLoaded && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#f0f0f0',
            color: '#999'
          }}>
            <span style={{ fontSize: '20px' }}>📷</span>
          </div>
        )}
        {imageError ? (
          <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#f0f0f0',
            color: '#999',
            fontSize: '32px'
          }}>
            🍽️
          </div>
        ) : (
          <img
            src={item.image.includes('?') ? `${item.image}&auto=format&fit=crop&q=80` : `${item.image}?auto=format&fit=crop&q=80`}
            alt={item.name}
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true);
              setImageLoaded(true);
            }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '8px',
              display: imageLoaded ? 'block' : 'none'
            }}
            loading="eager"
            decoding="async"
          />
        )}
      </div>
      
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>{item.name}</h3>
        
        {item.selectedSize && (
          <p style={{ margin: '5px 0', color: '#666', fontSize: '14px' }}>
            Boyut: {item.selectedSize}
          </p>
        )}
        
        {item.selectedExtras && item.selectedExtras.length > 0 && (
          <p style={{ margin: '5px 0', color: '#666', fontSize: '14px' }}>
            Ekstralar: {item.selectedExtras.join(', ')}
          </p>
        )}
        
        {item.note && (
          <p style={{ margin: '5px 0', color: '#666', fontSize: '14px', fontStyle: 'italic' }}>
            Not: {item.note}
          </p>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
          <QuantitySelector
            quantity={item.quantity}
            onIncrease={() => updateQuantity(item.cartItemId, item.quantity + 1)}
            onDecrease={() => updateQuantity(item.cartItemId, item.quantity - 1)}
          />
          
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: '0', fontSize: '18px', fontWeight: 'bold', color: '#ff4d4d' }}>
              {itemPrice.toFixed(2)} TL
            </p>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#999' }}>
              {unitPrice.toFixed(2)} TL / adet
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={() => removeFromCart(item.cartItemId)}
        style={{
          background: 'none',
          border: 'none',
          fontSize: '24px',
          cursor: 'pointer',
          color: '#999',
          padding: '5px',
          alignSelf: 'flex-start'
        }}
        title="Ürünü Kaldır"
      >
        ×
      </button>
    </div>
  );
}

export default CartItem;
