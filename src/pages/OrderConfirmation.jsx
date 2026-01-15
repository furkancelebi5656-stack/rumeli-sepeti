import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Button from '../components/Button';

function OrderConfirmation() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderNumber = searchParams.get('orderNumber');

  // Tahmini teslimat süresi (30-45 dakika)
  const estimatedDelivery = '30-45 dakika';

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '60px 20px',
      textAlign: 'center'
    }}>
      <div style={{
        fontSize: '100px',
        marginBottom: '30px',
        animation: 'bounce 1s ease-in-out'
      }}>
        ✅
      </div>

      <h1 style={{
        fontSize: '36px',
        marginBottom: '20px',
        color: '#2e7d32'
      }}>
        Siparişiniz Alındı!
      </h1>

      <p style={{
        fontSize: '18px',
        color: '#666',
        marginBottom: '40px',
        lineHeight: '1.6'
      }}>
        Siparişiniz başarıyla oluşturuldu. En kısa sürede hazırlanacak ve size teslim edilecektir.
      </p>

      <div style={{
        background: '#f8f9fa',
        padding: '30px',
        borderRadius: '12px',
        marginBottom: '40px',
        textAlign: 'left'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#333' }}>
            Sipariş Numarası
          </h3>
          <p style={{
            margin: 0,
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#ff4d4d'
          }}>
            {orderNumber || 'RS-XXXXXX'}
          </p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#333' }}>
            Tahmini Teslimat Süresi
          </h3>
          <p style={{ margin: 0, fontSize: '18px', color: '#666' }}>
            {estimatedDelivery}
          </p>
        </div>

        <div>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#333' }}>
            Sipariş Durumu
          </h3>
          <p style={{
            margin: 0,
            fontSize: '18px',
            color: '#2e7d32',
            fontWeight: '600'
          }}>
            Hazırlanıyor
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Button onClick={() => navigate('/siparislerim')}>
          Siparişlerimi Görüntüle
        </Button>
        <Button variant="secondary" onClick={() => navigate('/')}>
          Ana Sayfa
        </Button>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}

export default OrderConfirmation;
