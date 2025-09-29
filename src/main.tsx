// main.tsx - ACTUALIZADO
import React from 'react';
import ReactDOM from 'react-dom/client';
import MainRouter from './MainRouter';
import { OrderProvider } from './components/context/OrderContext';
import { GameProvider } from './components/context/GameContext';
import { UserProvider } from './components/context/UserContext'; // ✅ Nueva importación
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <OrderProvider>
      <GameProvider>
        <UserProvider> {/* ✅ Nuevo provider */}
          <MainRouter />
        </UserProvider>
      </GameProvider>
    </OrderProvider>
  </React.StrictMode>
);