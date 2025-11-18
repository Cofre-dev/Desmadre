// GameScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
  Alert
} from 'react-native';

// Importar la base de datos de cartas
import cardsData from './data/cards.json';

const { width } = Dimensions.get('window');

export default function GameScreen({ players, onExit }) {
  // Estado para el índice del jugador actual (rotación circular)
  const [currentTurnIndex, setCurrentTurnIndex] = useState(0);

  // Estado para todas las cartas (BD completa)
  const [allCards] = useState(cardsData);

  // Estado para las cartas disponibles (se van eliminando al usarse)
  const [availableCards, setAvailableCards] = useState([...cardsData]);

  // Estado para la carta actualmente mostrada
  const [currentCard, setCurrentCard] = useState(null);

  // Efecto que se ejecuta al montar el componente: seleccionar la primera carta
  useEffect(() => {
    selectRandomCard();
  }, []);

  // Función para seleccionar una carta aleatoria del pool disponible
  const selectRandomCard = () => {
    // Si no quedan cartas disponibles, recargar el mazo completo
    if (availableCards.length === 0) {
      Alert.alert(
        '🔄 ¡Mazo recargado!',
        'Se acabaron las cartas. ¡Volvemos a empezar con todas!',
        [{ text: 'Dale', style: 'default' }]
      );
      setAvailableCards([...allCards]);
      return;
    }

    // Seleccionar un índice aleatorio
    const randomIndex = Math.floor(Math.random() * availableCards.length);
    const selectedCard = availableCards[randomIndex];

    // Establecer la carta actual
    setCurrentCard(selectedCard);

    // Crear un nuevo array SIN la carta seleccionada (para evitar repetición)
    const updatedCards = availableCards.filter((_, index) => index !== randomIndex);
    setAvailableCards(updatedCards);
  };

  // Función para avanzar al siguiente turno
  const nextTurn = () => {
    // Rotación circular: cuando llegamos al último jugador, volvemos al primero
    const nextIndex = (currentTurnIndex + 1) % players.length;
    setCurrentTurnIndex(nextIndex);

    // Seleccionar una nueva carta
    selectRandomCard();
  };

  // Función para salir del juego y volver al Home
  const handleExit = () => {
    Alert.alert(
      '¿Seguro que quieres salir?',
      'Se perderá el progreso del juego.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Salir', style: 'destructive', onPress: onExit }
      ]
    );
  };

  // Si no hay carta actual, mostrar loading
  if (!currentCard) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Cargando el desmadre...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Botón de salida */}
      <TouchableOpacity style={styles.exitButton} onPress={handleExit}>
        <Text style={styles.exitButtonText}>✕</Text>
      </TouchableOpacity>

      {/* Indicador de turno */}
      <View style={styles.turnIndicator}>
        <Text style={styles.turnLabel}>LE TOCA A:</Text>
        <Text style={styles.currentPlayerName}>{players[currentTurnIndex]}</Text>
      </View>

      {/* Carta central con color dinámico según categoría */}
      <View style={[styles.card, { borderColor: currentCard.colorCode }]}>
        {/* Categoría */}
        <View style={[styles.categoryBadge, { backgroundColor: currentCard.colorCode }]}>
          <Text style={styles.categoryText}>{currentCard.category.replace(/_/g, ' ')}</Text>
        </View>

        {/* Título de la carta */}
        <Text style={[styles.cardTitle, { color: currentCard.colorCode }]}>
          {currentCard.title}
        </Text>

        {/* Texto principal del reto/verdad/bebida */}
        <Text style={styles.cardText}>{currentCard.text}</Text>

        {/* Penalización (si existe) */}
        {currentCard.penalty !== 'N/A' && (
          <View style={styles.penaltyContainer}>
            <Text style={styles.penaltyLabel}>SI TE RAJAS:</Text>
            <Text style={styles.penaltyText}>{currentCard.penalty}</Text>
          </View>
        )}
      </View>

      {/* Contador de cartas restantes */}
      <Text style={styles.cardsRemaining}>
        {availableCards.length} cartas restantes en el mazo
      </Text>

      {/* Botón para siguiente turno */}
      <TouchableOpacity style={styles.nextButton} onPress={nextTurn}>
        <Text style={styles.nextButtonText}>¡DALE PARA QUE ARDA! 🔥</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: 20,
    paddingTop: 50,
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  exitButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  exitButtonText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  turnIndicator: {
    alignItems: 'center',
    marginBottom: 30,
  },
  turnLabel: {
    fontSize: 14,
    color: '#666',
    letterSpacing: 2,
  },
  currentPlayerName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    padding: 30,
    borderWidth: 4,
    minHeight: 400,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  categoryBadge: {
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 20,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000',
    letterSpacing: 1,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  cardText: {
    fontSize: 20,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 30,
  },
  penaltyContainer: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#FF000020',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FF0000',
  },
  penaltyLabel: {
    fontSize: 12,
    color: '#FF6666',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  penaltyText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  cardsRemaining: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  nextButton: {
    backgroundColor: '#FF00AA',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  nextButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
