// components/autenticacion/login.tsx - VERSIÓN MÁGICA
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../assets/estilos4.css';

const LoginForm: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="bg-light min-vh-100">
      <header className="d-flex align-items-center p-3">
        <div className="logo">
          <img
            src="/img/logo.png"
            alt="Logo PowerStore"
            style={{ cursor: 'pointer', maxWidth: '80px' }}
            onClick={() => navigate('/')}
          />
        </div>
        <div className="brand ms-2">
          <h2 className="mb-1">PowerStore</h2>
        </div>
      </header>

      <main className="d-flex align-items-center justify-content-center main-background" style={{ minHeight: 'calc(100vh - 100px)' }}>
        <div className="login-box text-center">
          <h2 className="mb-4">
            Acceder al
            <br />
            Círculo de Magos
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3 text-start">
              <label htmlFor="username" className="form-label">🔮 Runa de Identificación:</label>
              <input type="text" className="form-control" id="username" required />
            </div>

            <div className="mb-3 text-start">
              <label htmlFor="password" className="form-label">✨ Contraseña Arcana:</label>
              <input type="password" className="form-control" id="password" required />
            </div>

            <button type="submit" className="btn btn-light w-100 btn-custom mb-2">
              🧙‍♂️ Invocar Portal
            </button>

            <div className="d-flex justify-content-between">
              <Link to="/recuperar" className="forgot-password">¿Olvidaste tu conjuro?</Link>
              <Link to="/admin-panel" className="forgot-password">¿Eres el Archimago?</Link>
            </div>
          </form>

          <p className="mt-3 create-account">
            ¿Nuevo en el reino mágico? <Link to="/crear-cuenta">Únete al Círculo</Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default LoginForm;