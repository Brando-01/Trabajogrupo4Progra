// components/context/GameContext.tsx - VERSIÓN CORREGIDA
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { Game } from '../types';
import { games as initialGames } from '../data/games'; // ✅ Importar desde datos actualizados

interface GameContextType {
  games: Game[];
  addGame: (game: Omit<Game, 'id'>) => void;
  updateGame: (id: number, game: Partial<Game>) => void;
  deleteGame: (id: number) => void;
  toggleGameStatus: (id: number) => void;
  getGameById: (id: number) => Game | undefined; // ✅ Nueva función útil
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const GAMES_STORAGE_KEY = 'powermagic-games-data'; // ✅ Clave actualizada

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [games, setGames] = useState<Game[]>(() => {
    try {
      const saved = localStorage.getItem(GAMES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        console.log('🔮 Poderes cargados desde localStorage:', parsed.length);
        return parsed;
      }
      // ✅ Si no hay datos guardados, usar los datos actualizados de games.ts
      console.log('✨ Cargando poderes iniciales desde datos mágicos');
      return initialGames;
    } catch (error) {
      console.error('❌ Error cargando poderes:', error);
      return initialGames;
    }
  });

  // ✅ GUARDAR EN LOCALSTORAGE CUANDO CAMBIAN LOS DATOS
  useEffect(() => {
    try {
      localStorage.setItem(GAMES_STORAGE_KEY, JSON.stringify(games));
      console.log('💾 Poderes guardados en localStorage:', games.length);
    } catch (error) {
      console.error('❌ Error guardando poderes:', error);
    }
  }, [games]);

  // ✅ AGREGAR NUEVO PODER
  const addGame = (gameData: Omit<Game, 'id'>) => {
    const newGame: Game = {
      ...gameData,
      id: Math.max(...games.map(g => g.id), 0) + 1, // ✅ ID único
      reviews: gameData.reviews || [],
      rating: gameData.rating || 0,
      stock: gameData.stock || 10,
      isActive: gameData.isActive !== undefined ? gameData.isActive : true,
      sku: gameData.sku || `PODER-${Date.now()}`,
      featured: gameData.featured || false
    };

    setGames(prev => {
      const newGames = [newGame, ...prev];
      console.log('✨ Nuevo poder agregado:', newGame.title);
      return newGames;
    });
  };

  // ✅ ACTUALIZAR PODER EXISTENTE
  const updateGame = (id: number, gameData: Partial<Game>) => {
    setGames(prev => {
      const updatedGames = prev.map(game => 
        game.id === id ? { ...game, ...gameData } : game
      );
      console.log('✏️ Poder actualizado:', id, gameData);
      return updatedGames;
    });
  };

  // ✅ ELIMINAR PODER
  const deleteGame = (id: number) => {
    setGames(prev => {
      const filteredGames = prev.filter(game => game.id !== id);
      console.log('🗑️ Poder eliminado:', id);
      return filteredGames;
    });
  };

  // ✅ ACTIVAR/DESACTIVAR PODER
  const toggleGameStatus = (id: number) => {
    setGames(prev => {
      const updatedGames = prev.map(game => 
        game.id === id ? { ...game, isActive: !game.isActive } : game
      );
      console.log('🔄 Estado cambiado para poder:', id);
      return updatedGames;
    });
  };

  // ✅ OBTENER PODER POR ID (útil para detalles)
  const getGameById = (id: number): Game | undefined => {
    return games.find(game => game.id === id);
  };

  const value: GameContextType = {
    games,
    addGame,
    updateGame,
    deleteGame,
    toggleGameStatus,
    getGameById
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};