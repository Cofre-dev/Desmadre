// HomeScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert
} from 'react-native';

export default function HomeScreen({ onStartGame }) {
  // Estado para almacenar la lista de jugadores
  const [players, setPlayers] = useState([]);
  // Estado para el input actual donde el usuario escribe el nombre
  const [currentInput, setCurrentInput] = useState('');

  // Función para agregar un jugador a la lista
  const addPlayer = () => {
    // Validar que el nombre no esté vacío
    if (currentInput.trim() === '') {
      Alert.alert('¡Ey!', 'Escribe un nombre, desgraciado.');
      return;
    }

    // Validar que no haya nombres duplicados
    if (players.includes(currentInput.trim())) {
      Alert.alert('¡Ey!', 'Ese nombre ya existe. Usa un apodo diferente.');
      return;
    }

    // Agregar el jugador al array y limpiar el input
    setPlayers([...players, currentInput.trim()]);
    setCurrentInput('');
  };

  // Función para eliminar un jugador de la lista
  const removePlayer = (playerName) => {
    setPlayers(players.filter(p => p !== playerName));
  };

  // Función para iniciar el juego
  const startGame = () => {
    // Validar que haya al menos 2 jugadores
    if (players.length < 2) {
      Alert.alert('¡Espera!', 'Necesitas al menos 2 jugadores para el desmadre.');
      return;
    }

    // Llamar a la función del padre (App.js) para cambiar de pantalla
    onStartGame(players);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Título principal */}
      <Text style={styles.title}>🔥 EL DESMADRE TOTAL 🔥</Text>
      <Text style={styles.subtitle}>Agrega a los desgraciados que van a jugar</Text>

      {/* Input para agregar jugadores */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nombre del jugador"
          placeholderTextColor="#666"
          value={currentInput}
          onChangeText={setCurrentInput}
          onSubmitEditing={addPlayer}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addButton} onPress={addPlayer}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de jugadores agregados */}
      <ScrollView style={styles.playerList}>
        {players.map((player, index) => (
          <View key={index} style={styles.playerItem}>
            <Text style={styles.playerName}>{player}</Text>
            <TouchableOpacity onPress={() => removePlayer(player)}>
              <Text style={styles.removeButton}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* Contador de jugadores */}
      <Text style={styles.playerCount}>
        {players.length} {players.length === 1 ? 'jugador' : 'jugadores'}
      </Text>

      {/* Botón para iniciar el juego */}
      <TouchableOpacity
        style={[styles.startButton, players.length < 2 && styles.startButtonDisabled]}
        onPress={startGame}
        disabled={players.length < 2}
      >
        <Text style={styles.startButtonText}>¡EMPEZAR EL DESMADRE!</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF00AA',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#00FFCC',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    color: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#00FFCC',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 30,
    color: '#121212',
    fontWeight: 'bold',
  },
  playerList: {
    flex: 1,
    marginBottom: 20,
  },
  playerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  playerName: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  removeButton: {
    fontSize: 24,
    color: '#FF00AA',
    fontWeight: 'bold',
  },
  playerCount: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  startButton: {
    backgroundColor: '#FF00AA',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  startButtonDisabled: {
    backgroundColor: '#333',
  },
  startButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
