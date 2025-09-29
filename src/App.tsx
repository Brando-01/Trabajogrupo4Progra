// App.tsx - CON TEMA MÁGICO APLICADO
import React, { useState, useEffect } from 'react';
import Navbar from './components/menu/Navbar';
import CartPanel from './components/menu/CartPanel';
import SearchPanel from './components/menu/SearchPanel';
import PriceFilterPanel from './components/menu/PriceFilterPanel';
import Carousel from './components/menu/Carousel';
import GameGrid from './components/menu/GameGrid';
import GameModal from './components/menu/Gamemodal';
import BuyModal from './components/menu/BuyModal';
import Footer from './components/common/Footer';
import DebugTools from './components/DebugTools';
import type { Game } from './components/types';
import { useGame } from './components/context/GameContext';
import MagicParticles from './components/common/MagicParticles'; // ✅ Nuevo componente
import './assets/magic-theme.css'; // ✅ Tema mágico

interface Filters {
  category: string;
  platform: string;
}

function App() {
  const { games } = useGame();
  
  // Estados para los filtros
  const [filters, setFilters] = useState<Filters>({
    category: 'All',
    platform: 'Todas'
  });

  // Estados para la UI
  const [cartItems, setCartItems] = useState<Game[]>([]);
  const [savedItems, setSavedItems] = useState<Game[]>([]);
  const [uiState, setUiState] = useState({
    cartVisible: false,
    searchVisible: false,
    priceFilterVisible: false,
    buyModalVisible: false
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [priceLimit, setPriceLimit] = useState(100);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  // Persistencia de filtros
  useEffect(() => {
    const savedFilters = localStorage.getItem('gameFilters');
    if (savedFilters) {
      setFilters(JSON.parse(savedFilters));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('gameFilters', JSON.stringify(filters));
  }, [filters]);

  // Persistencia del carrito
  useEffect(() => {
    const savedCart = localStorage.getItem('shopping-cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('shopping-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Persistencia de items guardados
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

  // ✅ FILTRAR PODERES - SOLO MOSTRAR PODERES ACTIVOS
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

  // Handlers del grimorio
  const handleAddToCart = (game: Game) => {
    setCartItems(prev => {
      const newCart = [...prev, game];
      console.log('🔮 Poder agregado al grimorio:', game.title);
      console.log('📜 Grimorio actual:', newCart.length, 'hechizos');
      return newCart;
    });
  };

  const handleRemoveFromCart = (id: number) => {
    setCartItems(prev => {
      const newCart = prev.filter(game => game.id !== id);
      console.log('🗑️ Poder eliminado del grimorio');
      console.log('📜 Grimorio actual:', newCart.length, 'hechizos');
      return newCart;
    });
  };

  // Handlers de hechizos guardados
  const handleSaveForLater = (game: Game) => {
    console.log('💾 Guardando poder para después:', game.title);
    
    // Remover del grimorio
    setCartItems(prev => prev.filter(item => item.id !== game.id));
    
    // Agregar a guardados
    setSavedItems(prev => {
      if (prev.some(item => item.id === game.id)) {
        console.log('⚠️ Poder ya está en guardados');
        return prev;
      }
      const newSaved = [...prev, game];
      console.log('✅ Hechizos guardados actualizados:', newSaved.length, 'poderes');
      return newSaved;
    });
  };

  const handleMoveToCart = (game: Game) => {
    console.log('🔮 Moviendo poder al grimorio:', game.title);
    
    // Remover de guardados
    setSavedItems(prev => prev.filter(item => item.id !== game.id));
    
    // Agregar al grimorio
    setCartItems(prev => [...prev, game]);
  };

  const handleRemoveSaved = (id: number) => {
    console.log('🗑️ Eliminando poder de guardados');
    setSavedItems(prev => prev.filter(item => item.id !== id));
  };

  const handleClearSaved = () => {
    console.log('🧹 Limpiando todos los hechizos guardados');
    setSavedItems([]);
  };

  // Handler para cuando se completa un ritual
  const handleOrderComplete = () => {
    console.log('✅ Ritual completado, limpiando grimorio...');
    console.log('📜 Poderes antes de limpiar:', cartItems.length);
    
    setCartItems([]);
    setUiState(prev => ({ ...prev, buyModalVisible: false }));
    
    console.log('🔄 Redirigiendo a confirmation-ritual...');
    window.location.href = '/order-confirmation';
  };

  const toggleUIState = (key: keyof typeof uiState) => {
    setUiState(prev => ({
      ...prev,
      [key]: !prev[key],
      // Cerrar otros paneles cuando se abre uno
      ...(key !== 'cartVisible' && { cartVisible: false }),
      ...(key !== 'searchVisible' && { searchVisible: false }),
      ...(key !== 'priceFilterVisible' && { priceFilterVisible: false })
    }));
  };

  const resetFilters = () => {
    setFilters({ category: 'All', platform: 'Todas' });
    setSearchQuery('');
    setPriceLimit(100);
  };

  // Función para vaciar todo el grimorio
  const clearCart = () => {
    setCartItems([]);
    console.log('🧹 Grimorio vaciado completamente');
  };

  return (
    <div className="app-container magic-bg"> {/* ✅ FONDO MÁGICO APLICADO */}
      
      {/* ✅ PARTÍCULAS MÁGICAS EN EL FONDO */}
      <MagicParticles />

      {/* Navbar */}
      <Navbar
        onFilterCategory={(cat) => {
          console.log('🎯 Filtro categoría:', cat);
          setFilters(prev => ({ ...prev, category: cat }));
        }}
        onFilterPlatform={(plat) => {
          console.log('🎯 Filtro elemento:', plat);
          setFilters(prev => ({ ...prev, platform: plat }));
        }}
        onToggleCart={() => {
          console.log('🔮 Abriendo/cerrando grimorio');
          toggleUIState('cartVisible');
        }}
        onToggleSearch={() => {
          console.log('🔍 Abriendo/cerrando búsqueda');
          toggleUIState('searchVisible');
        }}
        onTogglePrice={() => {
          console.log('💰 Abriendo/cerrando filtro de precio');
          toggleUIState('priceFilterVisible');
        }}
        cartItemCount={cartItems.length}
        savedItemsCount={savedItems.length}
      />

      {/* Paneles flotantes */}
      <CartPanel
        visible={uiState.cartVisible}
        onClose={() => {
          console.log('❌ Cerrando panel del grimorio');
          setUiState(prev => ({ ...prev, cartVisible: false }));
        }}
        items={cartItems}
        savedItems={savedItems}
        onRemove={handleRemoveFromCart}
        onRemoveSaved={handleRemoveSaved}
        onSaveForLater={handleSaveForLater}
        onMoveToCart={handleMoveToCart}
        onClearSaved={handleClearSaved}
        onBuy={() => {
          if (cartItems.length > 0) {
            console.log('🚀 Iniciando ritual con', cartItems.length, 'poderes');
            setUiState(prev => ({ ...prev, buyModalVisible: true }));
          } else {
            console.warn('⚠️ Intento de ritual con grimorio vacío');
            alert('Tu grimorio está vacío. Agrega poderes antes de invocar.');
          }
        }}
      />

      <SearchPanel
        visible={uiState.searchVisible}
        onClose={() => setUiState(prev => ({ ...prev, searchVisible: false }))}
        onSearch={(query) => {
          console.log('🔍 Búsqueda:', query);
          setSearchQuery(query);
        }}
      />

      <PriceFilterPanel
        visible={uiState.priceFilterVisible}
        onChange={(value) => {
          console.log('💰 Límite de precio cambiado a:', value);
          setPriceLimit(value);
        }}
        min={0}
        max={100}
        currentValue={priceLimit}
      />

      {/* Contenido principal */}
      <main className="main-content">
        <Carousel />
        
        <div className="container mt-3">
          {/* Info debug del estado actual - ESTILO MÁGICO */}
          <div className="alert alert-magic d-flex justify-content-between align-items-center"> {/* ✅ Clase mágica */}
            <div>
              <small>
                <strong className="text-glow">🔮 Tienda Mágica Activa:</strong> {filteredGames.length} de {games.length} poderes disponibles | 
                <span className="text-success"> {cartItems.length} en el grimorio</span> | 
                <span className="text-warning"> {savedItems.length} hechizos guardados</span>
                <br />
                <small className="text-muted">
                  ✨ Sistema de poderes en funcionamiento
                </small>
              </small>
            </div>
            <div>
              {cartItems.length > 0 && (
                <button 
                  className="btn btn-magic-danger btn-sm me-2" 
                  onClick={clearCart}
                  title="Vaciar grimorio"
                >
                  🧹 Vaciar Grimorio
                </button>
              )}
              {savedItems.length > 0 && (
                <button 
                  className="btn btn-magic-warning btn-sm" 
                  onClick={handleClearSaved}
                  title="Limpiar hechizos guardados"
                >
                  🧹 Limpiar Guardados
                </button>
              )}
            </div>
          </div>

          {/* Filtros activos - ESTILO MÁGICO */}
          <div className="active-filters-magic mb-3"> {/* ✅ Clase mágica */}
            {filters.category !== 'All' && (
              <span className="badge badge-magic me-2"> {/* ✅ Badge mágico */}
                {filters.category}
                <button 
                  onClick={() => {
                    console.log('❌ Removiendo filtro categoría');
                    setFilters(prev => ({ ...prev, category: 'All' }));
                  }} 
                  className="btn-close btn-close-white ms-2"
                />
              </span>
            )}
            {filters.platform !== 'Todas' && (
              <span className="badge badge-element me-2"> {/* ✅ Badge de elemento */}
                {filters.platform}
                <button 
                  onClick={() => {
                    console.log('❌ Removiendo filtro elemento');
                    setFilters(prev => ({ ...prev, platform: 'Todas' }));
                  }} 
                  className="btn-close btn-close-white ms-2"
                />
              </span>
            )}
            {(filters.category !== 'All' || filters.platform !== 'Todas') && (
              <button 
                className="btn btn-magic-secondary btn-sm" 
                onClick={resetFilters}
              >
                🗑️ Limpiar Filtros
              </button>
            )}
          </div>
        </div>

        {/* Grid de poderes */}
        <GameGrid 
          games={filteredGames} 
          onSelect={(game) => {
            console.log('🔮 Poder seleccionado:', game.title);
            setSelectedGame(game);
          }} 
        />
      </main>

      {/* Modales */}
      <GameModal
        game={selectedGame}
        onClose={() => {
          console.log('❌ Cerrando modal del poder');
          setSelectedGame(null);
        }}
        onAddToCart={(game) => {
          console.log('➕ Agregando al grimorio desde modal:', game.title);
          handleAddToCart(game);
        }}
      />

      <BuyModal
        visible={uiState.buyModalVisible && cartItems.length > 0}
        onClose={() => {
          console.log('❌ Cerrando modal de ritual');
          setUiState(prev => ({ ...prev, buyModalVisible: false }));
        }}
        cartItems={cartItems}
        onOrderComplete={handleOrderComplete}
      />

      {/* Footer */}
      <Footer />

      {/* Componente de debug (solo desarrollo) */}
      {process.env.NODE_ENV === 'development' && <DebugTools />}

      {/* Estilos adicionales específicos para App */}
      <style>{`
        .app-container {
          min-height: 100vh;
          position: relative;
        }
        .main-content {
          padding-top: 20px;
          flex: 1;
          position: relative;
          z-index: 1;
        }
        
        /* Alertas mágicas personalizadas */
        .alert-magic {
          background: rgba(107, 70, 193, 0.1);
          border: 1px solid rgba(107, 70, 193, 0.3);
          border-radius: 10px;
          color: #e2e8f0;
        }
        
        /* Filtros activos mágicos */
        .active-filters-magic {
          background: rgba(49, 130, 206, 0.1);
          padding: 12px;
          border-radius: 10px;
          min-height: 50px;
          border: 1px solid rgba(49, 130, 206, 0.3);
        }
        
        /* Botones mágicos personalizados */
        .btn-magic-danger {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          border: none;
          color: white;
        }
        
        .btn-magic-warning {
          background: linear-gradient(135deg, #f6e05e 0%, #d69e2e 100%);
          border: none;
          color: white;
        }
        
        .btn-magic-secondary {
          background: rgba(160, 174, 192, 0.2);
          border: 1px solid rgba(160, 174, 192, 0.4);
          color: #e2e8f0;
        }
        
        /* Badges de elementos */
        .badge-element {
          background: rgba(56, 178, 172, 0.2);
          border: 1px solid rgba(56, 178, 172, 0.4);
          color: #38b2ac;
        }
        
        /* Efecto glow para texto */
        .text-glow {
          text-shadow: 0 0 10px rgba(214, 158, 46, 0.5);
        }
        
        /* Responsive */
        @media (max-width: 768px) {
          .main-content {
            padding-top: 10px;
          }
          .active-filters-magic {
            padding: 8px;
          }
        }
      `}</style>
    </div>
  );
}

export default App;