import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer style={{
      background: '#2c3e50',
      color: 'white',
      padding: '40px 20px 20px',
      marginTop: '60px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '30px',
        marginBottom: '30px'
      }}>
        <div>
          <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>🍔 RumeliSepeti</h3>
          <p style={{ color: '#bdc3c7', lineHeight: '1.6' }}>
            Lezzetli yemeklerin adresi. Hızlı teslimat, taze ürünler.
          </p>
        </div>
        
        <div>
          <h4 style={{ marginBottom: '15px' }}>Hızlı Linkler</h4>
          <ul style={{ listStyle: 'none', padding: 0, color: '#bdc3c7' }}>
            <li style={{ marginBottom: '8px' }}>
              <Link to="/" style={{ color: '#bdc3c7', textDecoration: 'none' }}>Ana Sayfa</Link>
            </li>
            <li style={{ marginBottom: '8px' }}>
              <Link to="/menu" style={{ color: '#bdc3c7', textDecoration: 'none' }}>Menü</Link>
            </li>
            <li style={{ marginBottom: '8px' }}>
              <Link to="/siparislerim" style={{ color: '#bdc3c7', textDecoration: 'none' }}>Siparişlerim</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 style={{ marginBottom: '15px' }}>İletişim</h4>
          <ul style={{ listStyle: 'none', padding: 0, color: '#bdc3c7' }}>
            <li style={{ marginBottom: '8px' }}>📞 0850 123 45 67</li>
            <li style={{ marginBottom: '8px' }}>✉️ info@rumelisepeti.com</li>
            <li style={{ marginBottom: '8px' }}>📍 İstanbul, Türkiye</li>
          </ul>
        </div>

        <div>
          <h4 style={{ marginBottom: '15px' }}>Sosyal Medya</h4>
          <div style={{ display: 'flex', gap: '15px' }}>
            <a href="#" style={{ color: '#bdc3c7', fontSize: '24px', textDecoration: 'none' }}>📘</a>
            <a href="#" style={{ color: '#bdc3c7', fontSize: '24px', textDecoration: 'none' }}>📷</a>
            <a href="#" style={{ color: '#bdc3c7', fontSize: '24px', textDecoration: 'none' }}>🐦</a>
          </div>
        </div>
      </div>

      <div style={{
        borderTop: '1px solid #34495e',
        paddingTop: '20px',
        textAlign: 'center',
        color: '#95a5a6',
        fontSize: '14px'
      }}>
        <p>© 2024 RumeliSepeti. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
}

export default Footer;
