import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import SearchBar from './SearchBar';

function Navbar() {
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/menu?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 30px',
      backgroundColor: '#ff4d4d',
      color: 'white',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      flexWrap: 'wrap',
      gap: '15px'
    }}>
      <Link
        to="/"
        style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: 'white',
          textDecoration: 'none',
          whiteSpace: 'nowrap'
        }}
      >
        🍔 RumeliSepeti
      </Link>

      {/* Desktop Search Bar */}
      <div style={{ 
        flex: 1, 
        maxWidth: '500px', 
        margin: '0 30px',
        minWidth: '200px',
        display: 'none'
      }}
      className="desktop-search"
      >
        <form onSubmit={handleSearch}>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Ürün ara..."
          />
        </form>
      </div>

      {/* Desktop Menu */}
      <div style={{
        display: 'flex',
        gap: '15px',
        alignItems: 'center',
        flexWrap: 'nowrap'
      }}
      className="desktop-menu"
      >
        <Link
          to="/"
          style={{
            color: 'white',
            textDecoration: 'none',
            fontWeight: '500',
            whiteSpace: 'nowrap',
            fontSize: '14px'
          }}
        >
          Ana Sayfa
        </Link>
        <Link
          to="/menu"
          style={{
            color: 'white',
            textDecoration: 'none',
            fontWeight: '500',
            whiteSpace: 'nowrap',
            fontSize: '14px'
          }}
        >
          Menü
        </Link>
        <Link
          to="/siparislerim"
          style={{
            color: 'white',
            textDecoration: 'none',
            fontWeight: '500',
            whiteSpace: 'nowrap',
            fontSize: '14px'
          }}
        >
          Siparişlerim
        </Link>
        <Link
          to="/sepet"
          style={{
            position: 'relative',
            color: 'white',
            fontSize: '1.5rem',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: '30px',
            height: '30px'
          }}
        >
          🛒
          {totalItems > 0 && (
            <span style={{
              position: 'absolute',
              top: '-5px',
              right: '-5px',
              background: 'white',
              color: '#ff4d4d',
              borderRadius: '50%',
              fontSize: '0.7rem',
              minWidth: '18px',
              height: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              padding: '0 4px',
              boxSizing: 'border-box'
            }}>
              {totalItems > 99 ? '99+' : totalItems}
            </span>
          )}
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        style={{
          display: 'block',
          background: 'none',
          border: 'none',
          color: 'white',
          fontSize: '24px',
          cursor: 'pointer',
          padding: '5px'
        }}
        className="mobile-menu-btn"
      >
        {isMobileMenuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: '#ff4d4d',
          padding: '20px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          display: 'block'
        }}
        className="mobile-menu"
        >
          <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Ürün ara..."
            />
          </form>
          <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              display: 'block',
              color: 'white',
              textDecoration: 'none',
              padding: '10px 0',
              fontWeight: '500'
            }}
          >
            Ana Sayfa
          </Link>
          <Link
            to="/menu"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              display: 'block',
              color: 'white',
              textDecoration: 'none',
              padding: '10px 0',
              fontWeight: '500'
            }}
          >
            Menü
          </Link>
          <Link
            to="/siparislerim"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              display: 'block',
              color: 'white',
              textDecoration: 'none',
              padding: '10px 0',
              fontWeight: '500'
            }}
          >
            Siparişlerim
          </Link>
          <Link
            to="/sepet"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              display: 'block',
              color: 'white',
              textDecoration: 'none',
              padding: '10px 0',
              fontWeight: '500'
            }}
          >
            Sepet ({totalItems})
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
