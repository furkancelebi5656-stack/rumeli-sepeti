import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from './Badge';

function ProductCard({ product }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  const discountedPrice = product.discount > 0
    ? product.price * (1 - product.discount / 100)
    : product.price;

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  return (
    <Link
      to={`/urun/${product.id}`}
      style={{
        textDecoration: 'none',
        color: 'inherit',
        display: 'block'
      }}
    >
      <div style={{
        border: '1px solid #e0e0e0',
        borderRadius: '12px',
        overflow: 'hidden',
        background: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
      }}
      >
        <div style={{ position: 'relative', width: '100%', height: '200px', background: '#f0f0f0', overflow: 'hidden' }}>
          {!imageLoaded && !imageError && (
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
              color: '#999',
              zIndex: 1
            }}>
              <span style={{ fontSize: '24px' }}>📷</span>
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
              fontSize: '48px'
            }}>
              🍽️
            </div>
          ) : (
            <img
              src={product.image.includes('auto=format') ? product.image : (product.image.includes('?') ? `${product.image}&auto=format&fit=crop&q=80` : `${product.image}?auto=format&fit=crop&q=80`)}
              alt={product.name}
              onLoad={handleImageLoad}
              onError={handleImageError}
              style={{
                width: '100%',
                height: '200px',
                objectFit: 'cover',
                opacity: imageLoaded ? 1 : 0,
                transition: 'opacity 0.3s ease-in-out',
                position: 'absolute',
                top: 0,
                left: 0
              }}
              loading="eager"
              decoding="async"
            />
          )}
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            display: 'flex',
            gap: '5px',
            flexWrap: 'wrap'
          }}>
            {product.isPopular && <Badge variant="success">Popüler</Badge>}
            {product.isNew && <Badge variant="info">Yeni</Badge>}
            {product.discount > 0 && <Badge variant="warning">%{product.discount} İndirim</Badge>}
          </div>
        </div>

        <div style={{ padding: '15px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '600', flex: 1 }}>
              {product.name}
            </h3>
            <span style={{
              background: '#f0f0f0',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              whiteSpace: 'nowrap',
              marginLeft: '10px'
            }}>
              ⭐ {product.rating}
            </span>
          </div>

          <p style={{
            color: '#666',
            fontSize: '14px',
            marginBottom: '15px',
            flex: 1,
            lineHeight: '1.5'
          }}>
            {product.description}
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 'auto'
          }}>
            <div>
              {product.discount > 0 && (
                <span style={{
                  textDecoration: 'line-through',
                  color: '#999',
                  fontSize: '14px',
                  marginRight: '8px'
                }}>
                  {product.price} TL
                </span>
              )}
              <span style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: '#ff4d4d'
              }}>
                {discountedPrice.toFixed(2)} TL
              </span>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              style={{
                padding: '8px 16px',
                background: '#ff4d4d',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px'
              }}
            >
              Sepete Ekle
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
