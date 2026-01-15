import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import productsData from '../data/products.json';
import { useCart } from '../context/CartContext';
import QuantitySelector from '../components/QuantitySelector';
import Button from '../components/Button';
import Badge from '../components/Badge';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = productsData.find(p => p.id === parseInt(id));

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes && product.sizes.length > 0 ? product.sizes[0].name : null
  );
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [note, setNote] = useState('');
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h2>Ürün bulunamadı</h2>
        <Button onClick={() => navigate('/menu')} style={{ marginTop: '20px' }}>
          Menüye Dön
        </Button>
      </div>
    );
  }

  const handleExtraToggle = (extraName) => {
    setSelectedExtras(prev =>
      prev.includes(extraName)
        ? prev.filter(e => e !== extraName)
        : [...prev, extraName]
    );
  };

  const calculateTotalPrice = () => {
    let total = product.discount > 0 
      ? product.price * (1 - product.discount / 100) 
      : product.price;

    // Boyut fiyatı
    if (selectedSize && product.sizes) {
      const size = product.sizes.find(s => s.name === selectedSize);
      if (size) total += size.price;
    }

    // Ekstra malzeme fiyatları
    selectedExtras.forEach(extraName => {
      const extra = product.extras?.find(e => e.name === extraName);
      if (extra) total += extra.price;
    });

    return total * quantity;
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedExtras, note);
    alert('Ürün sepete eklendi!');
    navigate('/sepet');
  };

  const discountedPrice = product.discount > 0
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '40px',
        marginBottom: '40px'
      }}
      className="product-detail-grid"
      >
        {/* Ürün Görseli */}
        <div style={{ position: 'relative', width: '100%', background: '#f0f0f0', borderRadius: '12px', overflow: 'hidden' }}>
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
              color: '#999',
              minHeight: '400px'
            }}>
              <span style={{ fontSize: '48px' }}>📷</span>
            </div>
          )}
          {imageError ? (
            <div style={{
              width: '100%',
              minHeight: '400px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#f0f0f0',
              color: '#999',
              fontSize: '80px'
            }}>
              🍽️
            </div>
          ) : (
            <img
              src={product.image.includes('?') ? `${product.image}&auto=format&fit=crop&q=80` : `${product.image}?auto=format&fit=crop&q=80`}
              alt={product.name}
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setImageError(true);
                setImageLoaded(true);
              }}
              style={{
                width: '100%',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                display: imageLoaded ? 'block' : 'none',
                objectFit: 'cover'
              }}
              loading="eager"
              decoding="async"
            />
          )}
        </div>

        {/* Ürün Bilgileri */}
        <div>
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '15px', flexWrap: 'wrap' }}>
              {product.isPopular && <Badge variant="success">Popüler</Badge>}
              {product.isNew && <Badge variant="info">Yeni</Badge>}
              {product.discount > 0 && <Badge variant="warning">%{product.discount} İndirim</Badge>}
            </div>
            <h1 style={{ fontSize: '32px', marginBottom: '15px', color: '#333' }}>
              {product.name}
            </h1>
            <p style={{ color: '#666', fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
              {product.description}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              {product.discount > 0 && (
                <span style={{
                  textDecoration: 'line-through',
                  color: '#999',
                  fontSize: '20px'
                }}>
                  {product.price} TL
                </span>
              )}
              <span style={{
                fontSize: '32px',
                fontWeight: 'bold',
                color: '#ff4d4d'
              }}>
                {discountedPrice.toFixed(2)} TL
              </span>
              <span style={{
                background: '#f0f0f0',
                padding: '5px 12px',
                borderRadius: '20px',
                fontSize: '14px'
              }}>
                ⭐ {product.rating}
              </span>
            </div>
          </div>

          {/* Besin Değerleri */}
          {product.nutrition && (
            <div style={{
              background: '#f8f9fa',
              padding: '15px',
              borderRadius: '8px',
              marginBottom: '20px'
            }}>
              <h3 style={{ marginTop: 0, marginBottom: '10px', fontSize: '16px' }}>
                Besin Değerleri (100g)
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                <div>Kalori: {product.nutrition.calories} kcal</div>
                <div>Protein: {product.nutrition.protein}g</div>
                <div>Karbonhidrat: {product.nutrition.carbs}g</div>
                <div>Yağ: {product.nutrition.fat}g</div>
              </div>
            </div>
          )}

          {/* Boyut Seçimi */}
          {product.sizes && product.sizes.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ marginBottom: '10px', fontSize: '18px' }}>Boyut Seçin</h3>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {product.sizes.map(size => (
                  <button
                    key={size.name}
                    onClick={() => setSelectedSize(size.name)}
                    style={{
                      padding: '10px 20px',
                      border: `2px solid ${selectedSize === size.name ? '#ff4d4d' : '#e0e0e0'}`,
                      background: selectedSize === size.name ? '#ff4d4d' : 'white',
                      color: selectedSize === size.name ? 'white' : '#333',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: selectedSize === size.name ? '600' : '400'
                    }}
                  >
                    {size.name} {size.price > 0 && `(+${size.price} TL)`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Ekstra Malzemeler */}
          {product.extras && product.extras.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ marginBottom: '10px', fontSize: '18px' }}>Ekstra Malzemeler</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {product.extras.map(extra => (
                  <label
                    key={extra.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      cursor: 'pointer',
                      padding: '10px',
                      borderRadius: '8px',
                      background: selectedExtras.includes(extra.name) ? '#fff5f5' : 'white',
                      border: `1px solid ${selectedExtras.includes(extra.name) ? '#ff4d4d' : '#e0e0e0'}`
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedExtras.includes(extra.name)}
                      onChange={() => handleExtraToggle(extra.name)}
                      style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                    />
                    <span style={{ flex: 1 }}>{extra.name}</span>
                    <span style={{ color: '#ff4d4d', fontWeight: '600' }}>
                      +{extra.price} TL
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Adet Seçici */}
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '10px', fontSize: '18px' }}>Adet</h3>
            <QuantitySelector
              quantity={quantity}
              onIncrease={() => setQuantity(q => q + 1)}
              onDecrease={() => setQuantity(q => Math.max(1, q - 1))}
            />
          </div>

          {/* Sipariş Notu */}
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '10px', fontSize: '18px' }}>Sipariş Notu (Opsiyonel)</h3>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Özel isteklerinizi buraya yazabilirsiniz..."
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '14px',
                minHeight: '80px',
                resize: 'vertical',
                fontFamily: 'inherit'
              }}
            />
          </div>

          {/* Toplam Fiyat ve Sepete Ekle */}
          <div style={{
            background: '#f8f9fa',
            padding: '20px',
            borderRadius: '12px',
            marginBottom: '20px'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px'
            }}>
              <span style={{ fontSize: '18px', fontWeight: '600' }}>Toplam:</span>
              <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#ff4d4d' }}>
                {calculateTotalPrice().toFixed(2)} TL
              </span>
            </div>
            <Button
              onClick={handleAddToCart}
              style={{ width: '100%', padding: '15px', fontSize: '18px' }}
            >
              Sepete Ekle
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
