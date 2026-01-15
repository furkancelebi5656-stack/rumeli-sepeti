import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import productsData from '../data/products.json';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import Button from '../components/Button';

function Home() {
  const [selectedCategory, setSelectedCategory] = useState('Tümü');

  const categories = ['Tümü', ...new Set(productsData.map(p => p.category))];
  const popularProducts = productsData.filter(p => p.isPopular).slice(0, 6);
  const newProducts = productsData.filter(p => p.isNew).slice(0, 4);
  const discountedProducts = productsData.filter(p => p.discount > 0).slice(0, 4);

  const filteredProducts = selectedCategory === 'Tümü'
    ? productsData.slice(0, 8)
    : productsData.filter(p => p.category === selectedCategory).slice(0, 8);

  // Preload görselleri - sayfa yüklendiğinde tüm görselleri önceden yükle
  useEffect(() => {
    const allProducts = [
      ...popularProducts,
      ...newProducts,
      ...discountedProducts,
      ...filteredProducts
    ];
    
    // Tekrarları kaldır
    const uniqueProducts = Array.from(
      new Map(allProducts.map(p => [p.id, p])).values()
    );
    
    uniqueProducts.forEach(product => {
      const img = new Image();
      const imageUrl = product.image.includes('?') 
        ? `${product.image}&auto=format&fit=crop&q=80` 
        : `${product.image}?auto=format&fit=crop&q=80`;
      img.src = imageUrl;
    });
  }, [selectedCategory]);

  return (
    <div>
      {/* Hero Banner */}
      <section style={{
        background: 'linear-gradient(135deg, #ff4d4d 0%, #ff6b6b 100%)',
        color: 'white',
        padding: '80px 20px',
        textAlign: 'center',
        marginBottom: '60px'
      }}>
        <h1 style={{
          fontSize: '48px',
          marginBottom: '20px',
          fontWeight: 'bold'
        }}>
          RumeliSepeti'ne Hoş Geldiniz! 🍔
        </h1>
        <p style={{
          fontSize: '20px',
          marginBottom: '30px',
          opacity: 0.95
        }}>
          Lezzetli yemekler, hızlı teslimat. Siparişinizi hemen verin!
        </p>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/menu" style={{ textDecoration: 'none' }}>
            <Button style={{ padding: '15px 30px', fontSize: '18px' }}>
              Menüyü İncele
            </Button>
          </Link>
          <Link to="/siparislerim" style={{ textDecoration: 'none' }}>
            <Button variant="secondary" style={{ padding: '15px 30px', fontSize: '18px' }}>
              Siparişlerim
            </Button>
          </Link>
        </div>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* Günün Fırsatı */}
        {discountedProducts.length > 0 && (
          <section style={{ marginBottom: '60px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '30px'
            }}>
              <h2 style={{ fontSize: '28px', color: '#333' }}>🔥 Günün Fırsatı</h2>
              <Link to="/menu" style={{ color: '#ff4d4d', textDecoration: 'none', fontWeight: '600' }}>
                Tümünü Gör →
              </Link>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '25px'
            }}>
              {discountedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* Popüler Ürünler */}
        {popularProducts.length > 0 && (
          <section style={{ marginBottom: '60px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '30px'
            }}>
              <h2 style={{ fontSize: '28px', color: '#333' }}>⭐ Popüler Ürünler</h2>
              <Link to="/menu" style={{ color: '#ff4d4d', textDecoration: 'none', fontWeight: '600' }}>
                Tümünü Gör →
              </Link>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '25px'
            }}>
              {popularProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* Kategorilere Hızlı Erişim */}
        <section style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '28px', color: '#333', marginBottom: '30px' }}>
            Kategorilere Hızlı Erişim
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '20px'
          }}>
            {categories.filter(cat => cat !== 'Tümü').map(category => (
              <Link
                key={category}
                to="/menu"
                style={{
                  textDecoration: 'none',
                  color: 'inherit'
                }}
              >
                <div style={{
                  background: 'white',
                  border: '2px solid #e0e0e0',
                  borderRadius: '12px',
                  padding: '30px 20px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#ff4d4d';
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e0e0e0';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                }}
                >
                  <div style={{ fontSize: '48px', marginBottom: '15px' }}>
                    {category === 'Burgerler' && '🍔'}
                    {category === 'Pizzalar' && '🍕'}
                    {category === 'Ana Yemekler' && '🍖'}
                    {category === 'Salatalar' && '🥗'}
                    {category === 'İçecekler' && '🥤'}
                    {category === 'Tatlılar' && '🍰'}
                  </div>
                  <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '600', color: '#333' }}>
                    {category}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Yeni Ürünler */}
        {newProducts.length > 0 && (
          <section style={{ marginBottom: '60px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '30px'
            }}>
              <h2 style={{ fontSize: '28px', color: '#333' }}>🆕 Yeni Ürünler</h2>
              <Link to="/menu" style={{ color: '#ff4d4d', textDecoration: 'none', fontWeight: '600' }}>
                Tümünü Gör →
              </Link>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '25px'
            }}>
              {newProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* Öne Çıkan Ürünler */}
        <section style={{ marginBottom: '60px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '30px'
          }}>
            <h2 style={{ fontSize: '28px', color: '#333' }}>Öne Çıkan Ürünler</h2>
            <Link to="/menu" style={{ color: '#ff4d4d', textDecoration: 'none', fontWeight: '600' }}>
              Tümünü Gör →
            </Link>
          </div>
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '25px'
          }}>
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
