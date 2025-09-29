// MainRouter.tsx - VERSIÓN TEMPORAL SEGURA
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import App from './App';
import LoginForm from './components/autenticacion/login';
import CreateAccount from './components/autenticacion/CreateAccount';
import ResetPassword from './components/autenticacion/ResetPassword';
import VerifyIdentity from './components/autenticacion/VerifyIdentity';
import EditProfile from './components/autenticacion/EditProfile';
import AdminPanel from './components/admin/AdminPanel';
import OrderConfirmation from './components/orders/OrderConfirmation';
import OrderHistory from './components/orders/OrderHistory';
import OrderDetails from './components/orders/OrderDetails';
import TermsOfService from './components/legal/TermsOfService';
import UserDetails from './components/admin/UserDetails';
// Componentes temporales para las rutas que faltan
const PrivacyPolicy = () => (
  <div className="container mt-5">
    <h1>🔒 Política de Privacidad</h1>
    <p>Página en desarrollo...</p>
    <a href="/">Volver al inicio</a>
  </div>
);

const ShippingReturns = () => (
  <div className="container mt-5">
    <h1>🚚 Envíos y Devoluciones</h1>
    <p>Página en desarrollo...</p>
    <a href="/">Volver al inicio</a>
  </div>
);

const Contact = () => (
  <div className="container mt-5">
    <h1>📞 Contacto</h1>
    <p>Página en desarrollo...</p>
    <a href="/">Volver al inicio</a>
  </div>
);

const MainRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/crear-cuenta" element={<CreateAccount />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/recuperar" element={<ResetPassword />} />
        <Route path="/verificar" element={<VerifyIdentity />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
        <Route path="/order-confirmation" element={<OrderConfirmation onContinueShopping={() => window.location.href = '/'} />} />
        <Route path="/order-history" element={<OrderHistory />} />
        <Route path="/order-details/:orderId" element={<OrderDetails />} />
        <Route path="/admin/user-details/:userId" element={<UserDetails />} />
        {/* Rutas legales */}
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/shipping" element={<ShippingReturns />} />
        <Route path="/contact" element={<Contact />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default MainRouter;