import React from 'react';

function QuantitySelector({ quantity, onIncrease, onDecrease, min = 1, max = 99 }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '5px',
      width: 'fit-content'
    }}>
      <button
        onClick={onDecrease}
        disabled={quantity <= min}
        style={{
          width: '32px',
          height: '32px',
          border: 'none',
          background: quantity <= min ? '#f0f0f0' : '#ff4d4d',
          color: quantity <= min ? '#999' : 'white',
          borderRadius: '6px',
          cursor: quantity <= min ? 'not-allowed' : 'pointer',
          fontSize: '18px',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        −
      </button>
      <span style={{
        minWidth: '30px',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: '16px'
      }}>
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        disabled={quantity >= max}
        style={{
          width: '32px',
          height: '32px',
          border: 'none',
          background: quantity >= max ? '#f0f0f0' : '#ff4d4d',
          color: quantity >= max ? '#999' : 'white',
          borderRadius: '6px',
          cursor: quantity >= max ? 'not-allowed' : 'pointer',
          fontSize: '18px',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        +
      </button>
    </div>
  );
}

export default QuantitySelector;
