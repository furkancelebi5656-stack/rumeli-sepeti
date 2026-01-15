import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import CartItem from '../components/CartItem';

function Checkout() {
  const { cart, calculateSubtotal, calculateTax, calculateDiscount, calculateTotal, addOrder, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    city: '',
    district: '',
    neighborhood: '',
    address: '',
    deliveryTime: 'now',
    deliveryDate: '',
    deliveryHour: '',
    paymentMethod: 'cash',
    orderNote: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Hata mesajını temizle
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10,11}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'Ad gereklidir';
    if (!formData.lastName.trim()) newErrors.lastName = 'Soyad gereklidir';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefon gereklidir';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Geçerli bir telefon numarası giriniz (10-11 haneli)';
    }
    if (!formData.city.trim()) newErrors.city = 'İl gereklidir';
    if (!formData.district.trim()) newErrors.district = 'İlçe gereklidir';
    if (!formData.neighborhood.trim()) newErrors.neighborhood = 'Mahalle gereklidir';
    if (!formData.address.trim()) newErrors.address = 'Açık adres gereklidir';
    if (formData.deliveryTime === 'later' && !formData.deliveryDate) {
      newErrors.deliveryDate = 'Teslimat tarihi gereklidir';
    }
    if (formData.deliveryTime === 'later' && !formData.deliveryHour) {
      newErrors.deliveryHour = 'Teslimat saati gereklidir';
    }
    if (!formData.paymentMethod) newErrors.paymentMethod = 'Ödeme yöntemi seçiniz';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (cart.length === 0) {
      alert('Sepetiniz boş!');
      return;
    }

    const orderData = {
      items: cart.map(item => ({
        productId: item.id,
        name: item.name,
        quantity: item.quantity,
        size: item.selectedSize,
        extras: item.selectedExtras,
        note: item.note,
        price: item.price,
        sizes: item.sizes,
        extras: item.extras
      })),
      address: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        city: formData.city,
        district: formData.district,
        neighborhood: formData.neighborhood,
        address: formData.address
      },
      deliveryTime: formData.deliveryTime === 'now' 
        ? 'Hemen' 
        : `${formData.deliveryDate} ${formData.deliveryHour}`,
      paymentMethod: formData.paymentMethod,
      orderNote: formData.orderNote,
      subtotal: calculateSubtotal(),
      tax: calculateTax(),
      discount: calculateDiscount(),
      total: calculateTotal()
    };

    const newOrder = addOrder(orderData);
    clearCart();
    navigate(`/siparis-onay?orderNumber=${newOrder.orderNumber}`);
  };

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h2>Sepetiniz boş</h2>
        <Button onClick={() => navigate('/menu')} style={{ marginTop: '20px' }}>
          Menüye Git
        </Button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '30px', color: '#333' }}>Sipariş Formu</h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '30px'
      }}
      className="checkout-grid"
      >
        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Kişi Bilgileri */}
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '12px',
            marginBottom: '20px',
            border: '1px solid #e0e0e0'
          }}>
            <h2 style={{ marginTop: 0, marginBottom: '20px', fontSize: '20px' }}>
              Kişi Bilgileri
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                  Ad *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: `1px solid ${errors.firstName ? '#d32f2f' : '#e0e0e0'}`,
                    borderRadius: '6px',
                    fontSize: '16px'
                  }}
                />
                {errors.firstName && (
                  <span style={{ color: '#d32f2f', fontSize: '12px' }}>{errors.firstName}</span>
                )}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                  Soyad *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: `1px solid ${errors.lastName ? '#d32f2f' : '#e0e0e0'}`,
                    borderRadius: '6px',
                    fontSize: '16px'
                  }}
                />
                {errors.lastName && (
                  <span style={{ color: '#d32f2f', fontSize: '12px' }}>{errors.lastName}</span>
                )}
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                Telefon *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="05XX XXX XX XX"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: `1px solid ${errors.phone ? '#d32f2f' : '#e0e0e0'}`,
                  borderRadius: '6px',
                  fontSize: '16px'
                }}
              />
              {errors.phone && (
                <span style={{ color: '#d32f2f', fontSize: '12px' }}>{errors.phone}</span>
              )}
            </div>
          </div>

          {/* Adres Bilgileri */}
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '12px',
            marginBottom: '20px',
            border: '1px solid #e0e0e0'
          }}>
            <h2 style={{ marginTop: 0, marginBottom: '20px', fontSize: '20px' }}>
              Adres Bilgileri
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                  İl *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: `1px solid ${errors.city ? '#d32f2f' : '#e0e0e0'}`,
                    borderRadius: '6px',
                    fontSize: '16px'
                  }}
                />
                {errors.city && (
                  <span style={{ color: '#d32f2f', fontSize: '12px' }}>{errors.city}</span>
                )}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                  İlçe *
                </label>
                <input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: `1px solid ${errors.district ? '#d32f2f' : '#e0e0e0'}`,
                    borderRadius: '6px',
                    fontSize: '16px'
                  }}
                />
                {errors.district && (
                  <span style={{ color: '#d32f2f', fontSize: '12px' }}>{errors.district}</span>
                )}
              </div>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                Mahalle *
              </label>
              <input
                type="text"
                name="neighborhood"
                value={formData.neighborhood}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: `1px solid ${errors.neighborhood ? '#d32f2f' : '#e0e0e0'}`,
                  borderRadius: '6px',
                  fontSize: '16px'
                }}
              />
              {errors.neighborhood && (
                <span style={{ color: '#d32f2f', fontSize: '12px' }}>{errors.neighborhood}</span>
              )}
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                Açık Adres *
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: `1px solid ${errors.address ? '#d32f2f' : '#e0e0e0'}`,
                  borderRadius: '6px',
                  fontSize: '16px',
                  fontFamily: 'inherit',
                  resize: 'vertical'
                }}
              />
              {errors.address && (
                <span style={{ color: '#d32f2f', fontSize: '12px' }}>{errors.address}</span>
              )}
            </div>
          </div>

          {/* Teslimat Zamanı */}
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '12px',
            marginBottom: '20px',
            border: '1px solid #e0e0e0'
          }}>
            <h2 style={{ marginTop: 0, marginBottom: '20px', fontSize: '20px' }}>
              Teslimat Zamanı
            </h2>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', marginBottom: '15px' }}>
                <input
                  type="radio"
                  name="deliveryTime"
                  value="now"
                  checked={formData.deliveryTime === 'now'}
                  onChange={handleChange}
                  style={{ width: '20px', height: '20px' }}
                />
                <span>Hemen</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="deliveryTime"
                  value="later"
                  checked={formData.deliveryTime === 'later'}
                  onChange={handleChange}
                  style={{ width: '20px', height: '20px' }}
                />
                <span>İleri Tarih/Saat</span>
              </label>
            </div>
            {formData.deliveryTime === 'later' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                    Tarih *
                  </label>
                  <input
                    type="date"
                    name="deliveryDate"
                    value={formData.deliveryDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: `1px solid ${errors.deliveryDate ? '#d32f2f' : '#e0e0e0'}`,
                      borderRadius: '6px',
                      fontSize: '16px'
                    }}
                  />
                  {errors.deliveryDate && (
                    <span style={{ color: '#d32f2f', fontSize: '12px' }}>{errors.deliveryDate}</span>
                  )}
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                    Saat *
                  </label>
                  <input
                    type="time"
                    name="deliveryHour"
                    value={formData.deliveryHour}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: `1px solid ${errors.deliveryHour ? '#d32f2f' : '#e0e0e0'}`,
                      borderRadius: '6px',
                      fontSize: '16px'
                    }}
                  />
                  {errors.deliveryHour && (
                    <span style={{ color: '#d32f2f', fontSize: '12px' }}>{errors.deliveryHour}</span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Ödeme Yöntemi */}
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '12px',
            marginBottom: '20px',
            border: '1px solid #e0e0e0'
          }}>
            <h2 style={{ marginTop: 0, marginBottom: '20px', fontSize: '20px' }}>
              Ödeme Yöntemi *
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['cash', 'card', 'online'].map(method => (
                <label
                  key={method}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    cursor: 'pointer',
                    padding: '12px',
                    borderRadius: '8px',
                    border: `2px solid ${formData.paymentMethod === method ? '#ff4d4d' : '#e0e0e0'}`,
                    background: formData.paymentMethod === method ? '#fff5f5' : 'white'
                  }}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={formData.paymentMethod === method}
                    onChange={handleChange}
                    style={{ width: '20px', height: '20px' }}
                  />
                  <span>
                    {method === 'cash' && 'Kapıda Nakit'}
                    {method === 'card' && 'Kapıda Kart'}
                    {method === 'online' && 'Online Ödeme'}
                  </span>
                </label>
              ))}
            </div>
            {errors.paymentMethod && (
              <span style={{ color: '#d32f2f', fontSize: '12px', marginTop: '10px', display: 'block' }}>
                {errors.paymentMethod}
              </span>
            )}
          </div>

          {/* Sipariş Notu */}
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '12px',
            marginBottom: '20px',
            border: '1px solid #e0e0e0'
          }}>
            <h2 style={{ marginTop: 0, marginBottom: '20px', fontSize: '20px' }}>
              Sipariş Notu (Opsiyonel)
            </h2>
            <textarea
              name="orderNote"
              value={formData.orderNote}
              onChange={handleChange}
              rows="3"
              placeholder="Ekstra notlarınızı buraya yazabilirsiniz..."
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #e0e0e0',
                borderRadius: '6px',
                fontSize: '16px',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
            />
          </div>

          <Button
            type="submit"
            style={{ width: '100%', padding: '15px', fontSize: '18px', marginTop: '20px' }}
          >
            Siparişi Onayla
          </Button>
        </form>

        {/* Sipariş Özeti */}
        <div>
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '12px',
            border: '1px solid #e0e0e0',
            position: 'sticky',
            top: '100px'
          }}>
            <h2 style={{ marginTop: 0, marginBottom: '20px', fontSize: '20px' }}>
              Sipariş Özeti
            </h2>
            <div style={{ marginBottom: '20px', maxHeight: '400px', overflowY: 'auto' }}>
              {cart.map(item => (
                <CartItem key={item.cartItemId} item={item} />
              ))}
            </div>
            <div style={{ borderTop: '2px solid #e0e0e0', paddingTop: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Ara Toplam</span>
                <span>{calculateSubtotal().toFixed(2)} TL</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>KDV (%20)</span>
                <span>{calculateTax().toFixed(2)} TL</span>
              </div>
              {calculateDiscount() > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: '#2e7d32' }}>
                  <span>İndirim</span>
                  <span>-{calculateDiscount().toFixed(2)} TL</span>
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
                <span style={{ color: '#ff4d4d' }}>{calculateTotal().toFixed(2)} TL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
