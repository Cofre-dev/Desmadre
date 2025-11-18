// App.js
import React, { useState } from 'react';
import { View } from 'react-native';
import HomeScreen from './HomeScreen';
import GameScreen from './GameScreen';

export default function App() {
  // Estado para controlar qué pantalla mostrar ('home' o 'game')
  const [currentScreen, setCurrentScreen] = useState('home');

  // Estado para almacenar la lista de jugadores
  const [players, setPlayers] = useState([]);

  // Función que se ejecuta cuando se inicia el juego desde HomeScreen
  const handleStartGame = (playersList) => {
    setPlayers(playersList);
    setCurrentScreen('game');
  };

  // Función para volver al Home (salir del juego)
  const handleExitGame = () => {
    setCurrentScreen('home');
    setPlayers([]);
  };

  // Renderizado condicional: mostrar Home o Game según el estado
  return (
    <View style={{ flex: 1 }}>
      {currentScreen === 'home' ? (
        <HomeScreen onStartGame={handleStartGame} />
      ) : (
        <GameScreen players={players} onExit={handleExitGame} />
      )}
    </View>
  );
}
