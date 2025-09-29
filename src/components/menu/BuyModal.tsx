// components/menu/BuyModal.tsx - VERSIÓN MÁGICA
import React, { useState, useEffect } from 'react';
import ConfirmationModal from './ConfirmationModal';
import type { Game, ShippingAddress, PaymentMethod, Order } from '../types';
import { useOrder } from '../context/OrderContext';

interface BuyModalProps {
  visible: boolean;
  onClose: () => void;
  cartItems: Game[];
  onOrderComplete: () => void;
}

const BuyModal: React.FC<BuyModalProps> = ({ visible, onClose, cartItems, onOrderComplete }) => {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'credit-card' | 'qr' | 'paypal'>('credit-card');
  const { addOrder } = useOrder();

  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: 'Reino Mágico',
    zipCode: ''
  });

  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolder: ''
  });

  useEffect(() => {
    if (visible) {
      setCurrentStep(1);
      setPaymentMethod('credit-card');
      setShippingAddress({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        country: 'Reino Mágico',
        zipCode: ''
      });
      setCardData({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardHolder: ''
      });
    }
  }, [visible]);

  if (!visible || cartItems.length === 0) return null;

  // Calcular totales
  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const shippingCost = 5.00;
  const total = subtotal + shippingCost;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!shippingAddress.fullName.trim()) {
      alert('Por favor ingresa tu nombre de mago completo');
      return;
    }
    if (!shippingAddress.email.trim()) {
      alert('Por favor ingresa tu pergamino electrónico');
      return;
    }
    if (!shippingAddress.address.trim()) {
      alert('Por favor ingresa tu dirección en el reino');
      return;
    }
    if (!shippingAddress.city.trim()) {
      alert('Por favor ingresa tu ciudad mágica');
      return;
    }
    
    setCurrentStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (paymentMethod === 'credit-card') {
      if (!cardData.cardNumber.trim() || cardData.cardNumber.replace(/\s/g, '').length < 16) {
        alert('Por favor ingresa un número de tarjeta mágica válido (16 runas)');
        return;
      }
      if (!cardData.expiryDate.trim()) {
        alert('Por favor ingresa la fecha de expiración del hechizo');
        return;
      }
      if (!cardData.cvv.trim() || cardData.cvv.length < 3) {
        alert('Por favor ingresa el código de verificación arcano (3 símbolos)');
        return;
      }
      if (!cardData.cardHolder.trim()) {
        alert('Por favor ingresa el nombre del portador del artefacto');
        return;
      }
    }
    
    setCurrentStep(3);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cartItems.length === 0) {
      alert('Error: El grimorio está vacío. No se puede realizar el ritual.');
      onClose();
      return;
    }

    // Crear la orden mágica
    const orderItems = cartItems.map(item => ({
      game: item,
      quantity: 1,
      price: item.price
    }));

    const paymentData: PaymentMethod = {
      type: paymentMethod,
      ...(paymentMethod === 'credit-card' && {
        cardNumber: cardData.cardNumber.slice(-4),
        cardHolder: cardData.cardHolder
      })
    };

    const newOrder: Order = {
      id: 'RITUAL-' + Date.now(),
      userId: 'mago-' + Math.random().toString(36).substr(2, 9),
      items: orderItems,
      subtotal: subtotal,
      shippingCost: shippingCost,
      total: total,
      shippingAddress: shippingAddress,
      paymentMethod: paymentData,
      statusHistory: [
        {
          status: 'pending',
          timestamp: new Date().toISOString(),
          description: 'Ritual iniciado'
        },
        {
          status: 'confirmed',
          timestamp: new Date(Date.now() + 300000).toISOString(),
          description: 'Energía mágica confirmada'
        }
      ],
      currentStatus: 'confirmed',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      trackingNumber: 'GRIMO-' + Math.random().toString(36).substr(2, 9).toUpperCase()
    };

    // Guardar orden mágica
    addOrder(newOrder);
    setShowConfirmation(true);
    
    setTimeout(() => {
      onOrderComplete();
    }, 2000);
  };

  const isFormValid = () => {
    if (currentStep === 1) {
      return shippingAddress.fullName.trim() && 
             shippingAddress.email.trim() && 
             shippingAddress.address.trim() &&
             shippingAddress.city.trim();
    }
    
    if (currentStep === 2 && paymentMethod === 'credit-card') {
      return cardData.cardNumber.replace(/\s/g, '').length >= 16 &&
             cardData.expiryDate.trim() &&
             cardData.cvv.trim().length >= 3 &&
             cardData.cardHolder.trim();
    }
    
    return true;
  };

  const formatCardNumber = (value: string) => {
    return value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value.replace(/\D/g, ''));
    setCardData(prev => ({ ...prev, cardNumber: formatted }));
  };

  return (
    <>
      <div className="modal d-block" tabIndex={-1} role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header bg-dark text-white">
              <h5 className="modal-title">
                🧙‍♂️ Ritual de Invocación - Paso {currentStep} de 3
              </h5>
              <button type="button" className="btn-close btn-close-white" onClick={onClose} />
            </div>

            <div className="progress rounded-0" style={{ height: '4px' }}>
              <div className="progress-bar" style={{ width: `${(currentStep / 3) * 100}%` }} />
            </div>

            <form onSubmit={
              currentStep === 1 ? handleShippingSubmit :
              currentStep === 2 ? handlePaymentSubmit :
              handleFinalSubmit
            }>
              <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                
                {/* Paso 1: Datos del Mago */}
                {currentStep === 1 && (
                  <div>
                    <h6>📜 Información del Mago</h6>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Nombre Mágico Completo *</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={shippingAddress.fullName}
                          onChange={(e) => setShippingAddress(prev => ({...prev, fullName: e.target.value}))}
                          required 
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Pergamino Electrónico *</label>
                        <input 
                          type="email" 
                          className="form-control" 
                          value={shippingAddress.email}
                          onChange={(e) => setShippingAddress(prev => ({...prev, email: e.target.value}))}
                          required 
                        />
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label">📍 Dirección en el Reino *</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={shippingAddress.address}
                        onChange={(e) => setShippingAddress(prev => ({...prev, address: e.target.value}))}
                        required 
                      />
                    </div>
                    
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">🏰 Ciudad Mágica *</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={shippingAddress.city}
                          onChange={(e) => setShippingAddress(prev => ({...prev, city: e.target.value}))}
                          required 
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">🌍 Reino</label>
                        <select 
                          className="form-select"
                          value={shippingAddress.country}
                          onChange={(e) => setShippingAddress(prev => ({...prev, country: e.target.value}))}
                        >
                          <option>Reino Mágico</option>
                          <option>Tierra Media</option>
                          <option>Narnia</option>
                          <option>Hogwarts</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Paso 2: Método de Pago Mágico */}
                {currentStep === 2 && (
                  <div>
                    <h6>💎 Método de Intercambio Mágico</h6>
                    
                    <div className="mb-4">
                      <div className="form-check mb-2">
                        <input 
                          className="form-check-input"
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === 'credit-card'}
                          onChange={() => setPaymentMethod('credit-card')}
                        />
                        <label className="form-check-label">💳 Artefacto de Crédito</label>
                      </div>
                      
                      <div className="form-check mb-2">
                        <input 
                          className="form-check-input"
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === 'qr'}
                          onChange={() => setPaymentMethod('qr')}
                        />
                        <label className="form-check-label">📱 Símbolos Arcanos (QR)</label>
                      </div>
                    </div>

                    {paymentMethod === 'credit-card' && (
                      <div className="border p-3 rounded">
                        <div className="mb-3">
                          <label className="form-label">Número del Artefacto</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            placeholder="1234 5678 9012 3456"
                            value={cardData.cardNumber}
                            onChange={handleCardNumberChange}
                          />
                        </div>
                        
                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label className="form-label">Caducidad del Hechizo</label>
                            <input 
                              type="text" 
                              className="form-control" 
                              placeholder="MM/AA"
                              value={cardData.expiryDate}
                              onChange={(e) => setCardData(prev => ({...prev, expiryDate: e.target.value}))}
                            />
                          </div>
                          <div className="col-md-6 mb-3">
                            <label className="form-label">Código Arcano (CVV)</label>
                            <input 
                              type="text" 
                              className="form-control" 
                              placeholder="123"
                              value={cardData.cvv}
                              onChange={(e) => setCardData(prev => ({...prev, cvv: e.target.value}))}
                            />
                          </div>
                        </div>
                        
                        <div className="mb-3">
                          <label className="form-label">Nombre del Portador</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            value={cardData.cardHolder}
                            onChange={(e) => setCardData(prev => ({...prev, cardHolder: e.target.value}))}
                          />
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'qr' && (
                      <div className="text-center border p-4 rounded">
                        <div className="bg-light p-4 d-inline-block">
                          <div style={{ width: '150px', height: '150px', backgroundColor: '#ddd' }} className="d-flex align-items-center justify-content-center">
                            <span>⚡ SÍMBOLOS ARCANOS ⚡</span>
                          </div>
                        </div>
                        <p className="text-muted mt-3">
                          Escanea los símbolos con tu cristal mágico
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Paso 3: Resumen del Ritual */}
                {currentStep === 3 && (
                  <div>
                    <h6>📖 Resumen del Ritual</h6>
                    
                    <div className="mb-3">
                      <strong>Poderes a Invocar:</strong>
                      {cartItems.map(item => (
                        <div key={item.id} className="d-flex justify-content-between border-bottom py-2">
                          <span>🔮 {item.title}</span>
                          <span>${item.price.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mb-3">
                      <div className="d-flex justify-content-between">
                        <span>Subtotal:</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span>Envío Mágico:</span>
                        <span>${shippingCost.toFixed(2)}</span>
                      </div>
                      <div className="d-flex justify-content-between fw-bold">
                        <span>Energía Total Requerida:</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="alert alert-info">
                      <small>
                        ⚡ Los grimorios con los hechizos serán enviados a tu pergamino electrónico 
                        en los próximos instantes mágicos.
                      </small>
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-footer">
                {currentStep > 1 && (
                  <button type="button" className="btn btn-secondary" onClick={() => setCurrentStep(prev => prev - 1)}>
                    ← Paso Anterior
                  </button>
                )}
                
                {currentStep < 3 ? (
                  <button type="submit" className="btn btn-primary" disabled={!isFormValid()}>
                    Siguiente Paso →
                  </button>
                ) : (
                  <button type="submit" className="btn btn-success">
                    ✅ Confirmar Ritual
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      <ConfirmationModal
        visible={showConfirmation}
        onClose={() => {
          setShowConfirmation(false);
          onClose();
        }}
      />
    </>
  );
};

export default BuyModal;