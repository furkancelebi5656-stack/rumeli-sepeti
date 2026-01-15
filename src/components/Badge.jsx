import React from 'react';

function Badge({ children, variant = 'default', style = {} }) {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '12px',
    padding: '4px 10px',
    fontSize: '12px',
    fontWeight: '600',
    ...style
  };

  const variants = {
    default: {
      background: '#ff4d4d',
      color: 'white'
    },
    success: {
      background: '#52c41a',
      color: 'white'
    },
    warning: {
      background: '#faad14',
      color: 'white'
    },
    info: {
      background: '#1890ff',
      color: 'white'
    }
  };

  return (
    <span style={{ ...baseStyle, ...variants[variant] }}>
      {children}
    </span>
  );
}

export default Badge;
