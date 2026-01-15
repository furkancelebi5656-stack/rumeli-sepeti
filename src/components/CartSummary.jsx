import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import couponsData from '../data/coupons.json';
import Button from './Button';

function CartSummary({ onCheckout }) {
  const {
    calculateSubtotal,
    calculateTax,
    calculateDiscount,
    calculateTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');

  const subtotal = calculateSubtotal();
  const tax = calculateTax();
  const discount = calculateDiscount();
  const total = calculateTotal();

  const handleApplyCoupon = () => {
    setCouponError('');
    const coupon = couponsData.find(c => c.code.toUpperCase() === couponCode.toUpperCase() && c.isActive);
    
    if (!coupon) {
      setCouponError('Geçersiz kupon kodu');
      return;
    }

    if (subtotal < coupon.minOrderAmount) {
      setCouponError(`Minimum ${coupon.minOrderAmount} TL sipariş gereklidir`);
      return;
    }

    applyCoupon(coupon);
    setCouponCode('');
  };

  return (
    <div style={{
      background: 'white',
      padding: '25px',
      borderRadius: '12px',
      border: '1px solid #e0e0e0',
      position: 'sticky',
      top: '100px'
    }}>
      <h2 style={{ marginTop: 0, marginBottom: '20px', fontSize: '24px' }}>Sipariş Özeti</h2>

      {/* Kupon Kodu */}
      <div style={{ marginBottom: '20px' }}>
        {appliedCoupon ? (
          <div style={{
            background: '#e8f5e9',
            padding: '15px',
            borderRadius: '8px',
            marginBottom: '10px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ margin: 0, fontWeight: '600', color: '#2e7d32' }}>
                  {appliedCoupon.code}
                </p>
                <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>
                  {appliedCoupon.discountType === 'percentage' 
                    ? `%${appliedCoupon.discountValue} indirim`
                    : `${appliedCoupon.discountValue} TL indirim`}
                </p>
              </div>
              <button
                onClick={removeCoupon}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#d32f2f',
                  cursor: 'pointer',
                  fontSize: '18px',
                  padding: '5px'
                }}
              >
                ×
              </button>
            </div>
          </div>
        ) : (
          <div>
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder="Kupon kodu"
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #e0e0e0',
                borderRadius: '6px',
                marginBottom: '5px'
              }}
              onKeyPress={(e) => e.key === 'Enter' && handleApplyCoupon()}
            />
            {couponError && (
              <p style={{ color: '#d32f2f', fontSize: '12px', margin: '5px 0 0 0' }}>
                {couponError}
              </p>
            )}
            <Button
              variant="outline"
              onClick={handleApplyCoupon}
              style={{ width: '100%', marginTop: '10px', padding: '8px' }}
            >
              Kupon Uygula
            </Button>
          </div>
        )}
      </div>

      {/* Fiyat Detayları */}
      <div style={{ borderTop: '1px solid #e0e0e0', paddingTop: '15px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span>Ara Toplam</span>
          <span>{subtotal.toFixed(2)} TL</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span>KDV (%20)</span>
          <span>{tax.toFixed(2)} TL</span>
        </div>
        {discount > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: '#2e7d32' }}>
            <span>İndirim</span>
            <span>-{discount.toFixed(2)} TL</span>
          </div>
        )}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '15px',
          paddingTop: '15px',
          borderTop: '2px solid #e0e0e0',
          fontSize: '20px',
          fontWeight: 'bold'
        }}>
          <span>Toplam</span>
          <span style={{ color: '#ff4d4d' }}>{total.toFixed(2)} TL</span>
        </div>
      </div>

      <Button
        onClick={onCheckout}
        style={{ width: '100%', marginTop: '20px', padding: '15px' }}
        disabled={subtotal === 0}
      >
        Siparişi Tamamla
      </Button>
    </div>
  );
}

export default CartSummary;
