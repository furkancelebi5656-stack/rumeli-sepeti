import React from 'react';

function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div style={{
      display: 'flex',
      gap: '10px',
      overflowX: 'auto',
      padding: '20px 0',
      marginBottom: '20px'
    }}>
      {categories.map(category => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          style={{
            padding: '10px 20px',
            borderRadius: '25px',
            border: `2px solid ${selectedCategory === category ? '#ff4d4d' : '#e0e0e0'}`,
            background: selectedCategory === category ? '#ff4d4d' : 'white',
            color: selectedCategory === category ? 'white' : '#333',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            fontWeight: selectedCategory === category ? '600' : '400',
            transition: 'all 0.3s',
            fontSize: '14px'
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
