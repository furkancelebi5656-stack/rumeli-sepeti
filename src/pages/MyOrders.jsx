import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import Badge from '../components/Badge';

function MyOrders() {
  const { orders, reorder } = useCart();
  const navigate = useNavigate();
  const [expandedOrder, setExpandedOrder] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Hazırlanıyor':
        return 'warning';
      case 'Yolda':
        return 'info';
      case 'Teslim Edildi':
        return 'success';
      default:
        return 'default';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleReorder = (order) => {
    reorder(order);
    navigate('/sepet');
  };

  if (orders.length === 0) {
    return (
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '60px 20px',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '80px', marginBottom: '20px' }}>📦</div>
        <h2 style={{ fontSize: '28px', marginBottom: '15px', color: '#333' }}>
          Henüz Siparişiniz Yok
        </h2>
        <p style={{ color: '#666', marginBottom: '30px', fontSize: '16px' }}>
          Henüz hiç sipariş vermediniz. Menüden ürün seçerek ilk siparişinizi oluşturabilirsiniz.
        </p>
        <Button onClick={() => navigate('/menu')}>
          Menüye Git
        </Button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '30px', color: '#333' }}>Siparişlerim</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {orders.map(order => (
          <div
            key={order.id}
            style={{
              background: 'white',
              border: '1px solid #e0e0e0',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '15px',
              flexWrap: 'wrap',
              gap: '15px'
            }}>
              <div>
                <h3 style={{ margin: '0 0 5px 0', fontSize: '18px', color: '#333' }}>
                  Sipariş #{order.orderNumber}
                </h3>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
                  {formatDate(order.date)}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                <Badge variant={getStatusColor(order.status)}>
                  {order.status}
                </Badge>
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#ff4d4d' }}>
                  {order.total.toFixed(2)} TL
                </span>
              </div>
            </div>

            {expandedOrder === order.id ? (
              <div>
                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ marginBottom: '10px', fontSize: '16px' }}>Sipariş Detayları</h4>
                  <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '8px' }}>
                    {order.items.map((item, index) => (
                      <div
                        key={index}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '10px 0',
                          borderBottom: index < order.items.length - 1 ? '1px solid #e0e0e0' : 'none'
                        }}
                      >
                        <div>
                          <p style={{ margin: '0 0 5px 0', fontWeight: '600' }}>{item.name}</p>
                          <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
                            Adet: {item.quantity}
                            {item.size && ` • Boyut: ${item.size}`}
                            {item.extras && item.extras.length > 0 && ` • Ekstralar: ${item.extras.join(', ')}`}
                          </p>
                        </div>
                        <span style={{ fontWeight: '600' }}>
                          {(item.price * item.quantity).toFixed(2)} TL
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ marginBottom: '10px', fontSize: '16px' }}>Teslimat Bilgileri</h4>
                  <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '8px' }}>
                    <p style={{ margin: '5px 0' }}>
                      <strong>Ad Soyad:</strong> {order.address.firstName} {order.address.lastName}
                    </p>
                    <p style={{ margin: '5px 0' }}>
                      <strong>Telefon:</strong> {order.address.phone}
                    </p>
                    <p style={{ margin: '5px 0' }}>
                      <strong>Adres:</strong> {order.address.neighborhood}, {order.address.district}, {order.address.city}
                    </p>
                    <p style={{ margin: '5px 0' }}>
                      <strong>Detaylı Adres:</strong> {order.address.address}
                    </p>
                    <p style={{ margin: '5px 0' }}>
                      <strong>Teslimat Zamanı:</strong> {order.deliveryTime}
                    </p>
                    <p style={{ margin: '5px 0' }}>
                      <strong>Ödeme Yöntemi:</strong> {
                        order.paymentMethod === 'cash' ? 'Kapıda Nakit' :
                        order.paymentMethod === 'card' ? 'Kapıda Kart' :
                        'Online Ödeme'
                      }
                    </p>
                    {order.orderNote && (
                      <p style={{ margin: '5px 0' }}>
                        <strong>Sipariş Notu:</strong> {order.orderNote}
                      </p>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <Button
                    variant="secondary"
                    onClick={() => setExpandedOrder(null)}
                  >
                    Detayları Gizle
                  </Button>
                  <Button onClick={() => handleReorder(order)}>
                    Tekrar Sipariş Ver
                  </Button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <Button
                  variant="outline"
                  onClick={() => setExpandedOrder(order.id)}
                >
                  Detayları Görüntüle
                </Button>
                <Button onClick={() => handleReorder(order)}>
                  Tekrar Sipariş Ver
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyOrders;
