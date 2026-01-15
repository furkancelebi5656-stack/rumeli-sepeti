import React from 'react';

function Button({ children, onClick, variant = 'primary', disabled = false, style = {}, ...props }) {
  const baseStyle = {
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s',
    ...style
  };

  const variants = {
    primary: {
      background: disabled ? '#ccc' : '#ff4d4d',
      color: 'white',
    },
    secondary: {
      background: disabled ? '#f0f0f0' : 'white',
      color: disabled ? '#999' : '#ff4d4d',
      border: '2px solid #ff4d4d'
    },
    outline: {
      background: 'transparent',
      color: disabled ? '#999' : '#ff4d4d',
      border: `2px solid ${disabled ? '#ccc' : '#ff4d4d'}`
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{ ...baseStyle, ...variants[variant] }}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
