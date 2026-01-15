import React from 'react';

function SearchBar({ value, onChange, placeholder = "Ürün ara..." }) {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      maxWidth: '500px'
    }}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '12px 45px 12px 15px',
          border: '2px solid #e0e0e0',
          borderRadius: '25px',
          fontSize: '16px',
          outline: 'none',
          transition: 'border-color 0.3s'
        }}
        onFocus={(e) => e.target.style.borderColor = '#ff4d4d'}
        onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
      />
      <span style={{
        position: 'absolute',
        right: '15px',
        top: '50%',
        transform: 'translateY(-50%)',
        fontSize: '20px',
        color: '#999'
      }}>
        🔍
      </span>
    </div>
  );
}

export default SearchBar;
