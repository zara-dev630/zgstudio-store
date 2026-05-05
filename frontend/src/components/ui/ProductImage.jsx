import React from 'react';

const ProductImage = ({ name, category, color = '#E8D5C4' }) => {
  const gradients = {
    abayas: 'linear-gradient(135deg, #E8D5C4 0%, #D4B896 100%)',
    hijabs: 'linear-gradient(135deg, #F5E6E0 0%, #E8C4B8 100%)',
    accessories: 'linear-gradient(135deg, #B8963E 0%, #8A6E2A 100%)',
    bundles: 'linear-gradient(135deg, #4A5E45 0%, #2A3E25 100%)',
  };
  
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: gradients[category] || gradients.abayas,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        fontSize: '48px',
        marginBottom: '12px'
      }}>
        {category === 'abayas' ? '🧕' : 
         category === 'hijabs' ? '🧣' : 
         category === 'accessories' ? '📿' : '✨'}
      </div>
      <p style={{
        color: category === 'bundles' ? '#FAF7F2' : '#1A1A1A',
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: '16px',
        textAlign: 'center',
        fontWeight: '600'
      }}>{name}</p>
    </div>
  );
};

export default ProductImage;
