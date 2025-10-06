// App.tsx - CON TEMA MÁGICO APLICADO
import React, { useState, useEffect } from 'react';

interface Filters {
  category: string;
  platform: string;
}

import Navbar from './components/menu/Navbar';
import CartPanel from './components/menu/CartPanel';
import SearchPanel from './components/menu/SearchPanel';
import PriceFilterPanel from './components/menu/PriceFilterPanel';
import Carousel from './components/menu/Carousel';
import GameGrid from './components/menu/GameGrid';
import GameModal from './components/menu/Gamemodal';
import BuyModal from './components/menu/BuyModal';
import Footer from './components/common/Footer';
import AdminPanel from './components/admin/AdminPanel';
import DebugTools from './components/DebugTools';
import type { Game } from './components/types';
import { useGame } from './components/context/GameContext';
import MagicParticles from './components/common/MagicParticles';
import Hero from './components/common/Hero';
import './assets/magic-theme.css';

function App() {
  const { games } = useGame();
  const [filters, setFilters] = useState<Filters>({ category: 'All', platform: 'Todas' });
  const [cartItems, setCartItems] = useState<Game[]>([]);
  const [savedItems, setSavedItems] = useState<Game[]>([]);
  const [uiState, setUiState] = useState({ cartVisible: false, searchVisible: false, priceFilterVisible: false, buyModalVisible: false });
  const [searchQuery, setSearchQuery] = useState('');
  const [priceLimit, setPriceLimit] = useState(100);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('saved-items');
    if (saved) {
      try {
        setSavedItems(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading saved items:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('saved-items', JSON.stringify(savedItems));
  }, [savedItems]);

  const filteredGames = games
    .filter(game => game.isActive)
    .filter(game => {
      return (
        (filters.category === 'All' || game.category === filters.category) &&
        (filters.platform === 'Todas' || game.platform === filters.platform) &&
        game.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        game.price <= priceLimit
      );
    });

  const handleAddToCart = (game: Game) => {
    setCartItems(prev => [...prev, game]);
  };

  const handleRemoveFromCart = (id: number) => {
    setCartItems(prev => prev.filter(game => game.id !== id));
  };

  const handleSaveForLater = (game: Game) => {
    setCartItems(prev => prev.filter(item => item.id !== game.id));
    setSavedItems(prev => {
      if (prev.some(item => item.id === game.id)) {
        return prev;
      }
      return [...prev, game];
    });
  };

  const handleMoveToCart = (game: Game) => {
    setSavedItems(prev => prev.filter(item => item.id !== game.id));
    setCartItems(prev => [...prev, game]);
  };

  const handleRemoveSaved = (id: number) => {
    setSavedItems(prev => prev.filter(item => item.id !== id));
  };

  const handleClearSaved = () => {
    setSavedItems([]);
  };

  const handleOrderComplete = () => {
    setCartItems([]);
    setUiState(prev => ({ ...prev, buyModalVisible: false }));
    window.location.href = '/order-confirmation';
  };

  const toggleUIState = (key: keyof typeof uiState) => {
    setUiState(prev => {
      let newState = { ...prev };
      newState[key] = !prev[key];
      if (key !== 'cartVisible') newState.cartVisible = false;
      if (key !== 'searchVisible') newState.searchVisible = false;
      if (key !== 'priceFilterVisible') newState.priceFilterVisible = false;
      return newState;
    });
  };

  const resetFilters = () => {
    setFilters({ category: 'All', platform: 'Todas' });
    setSearchQuery('');
    setPriceLimit(100);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="app-container magic-bg">
      <MagicParticles />
      <Navbar
  onFilterCategory={(cat) => setFilters((prev: Filters) => ({ ...prev, category: cat }))}
  onFilterPlatform={(plat) => setFilters((prev: Filters) => ({ ...prev, platform: plat }))}
        onToggleCart={() => toggleUIState('cartVisible')}
        onToggleSearch={() => toggleUIState('searchVisible')}
        onTogglePrice={() => toggleUIState('priceFilterVisible')}
        cartItemCount={cartItems.length}
        savedItemsCount={savedItems.length}
      />
      <CartPanel
        visible={uiState.cartVisible}
        onClose={() => setUiState(prev => ({ ...prev, cartVisible: false }))}
        items={cartItems}
        savedItems={savedItems}
        onRemove={handleRemoveFromCart}
        onRemoveSaved={handleRemoveSaved}
        onSaveForLater={handleSaveForLater}
        onMoveToCart={handleMoveToCart}
        onClearSaved={handleClearSaved}
        onBuy={() => {
          if (cartItems.length > 0) {
            setUiState(prev => ({ ...prev, buyModalVisible: true }));
          } else {
            alert('Tu grimorio está vacío. Agrega poderes antes de invocar.');
          }
        }}
      />
      <SearchPanel
        visible={uiState.searchVisible}
        onSearch={setSearchQuery}
      />
      <PriceFilterPanel
        visible={uiState.priceFilterVisible}
        onChange={setPriceLimit}
        min={0}
        max={100}
      />
      <main className="main-content">
        <Carousel />
        <div className="container mt-3">
          <div className="alert alert-magic d-flex justify-content-between align-items-center">
            <div>
              <small>
                <strong className="text-glow">🔮 Tienda Mágica Activa:</strong> {filteredGames.length} de {games.length} poderes disponibles | 
                <span className="text-success"> {cartItems.length} en el grimorio</span> | 
                <span className="text-warning"> {savedItems.length} hechizos guardados</span>
                <br />
                <small className="text-muted">✨ Sistema de poderes en funcionamiento</small>
              </small>
            </div>
            <div>
              {cartItems.length > 0 && (
                <button className="btn btn-magic-danger btn-sm me-2" onClick={clearCart} title="Vaciar grimorio">🧹 Vaciar Grimorio</button>
              )}
              {savedItems.length > 0 && (
                <button className="btn btn-magic-warning btn-sm" onClick={handleClearSaved} title="Limpiar hechizos guardados">🧹 Limpiar Guardados</button>
              )}
            </div>
          </div>
          <div className="active-filters-magic mb-3">
            {filters.category !== 'All' && (
              <span className="badge badge-magic me-2">
                {filters.category}
                <button onClick={() => setFilters((prev: Filters) => ({ ...prev, category: 'All' }))} className="btn-close btn-close-white ms-2" />
              </span>
            )}
            {filters.platform !== 'Todas' && (
              <span className="badge badge-element me-2">
                {filters.platform}
                <button onClick={() => setFilters((prev: Filters) => ({ ...prev, platform: 'Todas' }))} className="btn-close btn-close-white ms-2" />
              </span>
            )}
            {(filters.category !== 'All' || filters.platform !== 'Todas') && (
              <button className="btn btn-magic-secondary btn-sm" onClick={resetFilters}>🗑️ Limpiar Filtros</button>
            )}
          </div>
        </div>
        <Hero />
        <GameGrid games={filteredGames} onSelect={setSelectedGame} />
        {/* El panel de admin ya NO se muestra aquí, solo en /admin-panel */}
      </main>
      <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} onAddToCart={handleAddToCart} />
      <BuyModal visible={uiState.buyModalVisible && cartItems.length > 0} onClose={() => setUiState(prev => ({ ...prev, buyModalVisible: false }))} cartItems={cartItems} onOrderComplete={handleOrderComplete} />
      <Footer />
      <style>{`
        .app-container { min-height: 100vh; position: relative; }
        .main-content { padding-top: 20px; flex: 1; position: relative; z-index: 1; }
        .alert-magic { background: rgba(107, 70, 193, 0.1); border: 1px solid rgba(107, 70, 193, 0.3); border-radius: 10px; color: #e2e8f0; }
        .active-filters-magic { background: rgba(49, 130, 206, 0.1); padding: 12px; border-radius: 10px; min-height: 50px; border: 1px solid rgba(49, 130, 206, 0.3); }
        .btn-magic-danger { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); border: none; color: white; }
        .btn-magic-warning { background: linear-gradient(135deg, #f6e05e 0%, #d69e2e 100%); border: none; color: white; }
        .btn-magic-secondary { background: rgba(160, 174, 192, 0.2); border: 1px solid rgba(160, 174, 192, 0.4); color: #e2e8f0; }
        .badge-element { background: rgba(56, 178, 172, 0.2); border: 1px solid rgba(56, 178, 172, 0.4); color: #38b2ac; }
        .text-glow { text-shadow: 0 0 10px rgba(214, 158, 46, 0.5); }
        @media (max-width: 768px) { .main-content { padding-top: 10px; } .active-filters-magic { padding: 8px; } }
        .navbar { position: relative; z-index: 1030 !important; }
        .dropdown-menu { z-index: 1050 !important; }
        .carousel { position: relative; z-index: 1 !important; }
        .main-content { position: relative; z-index: 1; }
        .modal { z-index: 1060 !important; }
        .game-modal-2 { z-index: 1070 !important; }
        .cart-panel { z-index: 1040 !important; }
        .search-panel { z-index: 1040 !important; }
      `}</style>
    </div>
  );
}

export default App;
