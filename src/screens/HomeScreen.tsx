import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet, Alert, ScrollView } from "react-native";
import { insertUser, getUser } from "../database/db"; // si quieres guardar resultados más adelante

export default function HomeScreen() {
  const [isConnected, setIsConnected] = useState(false);
  const [score, setScore] = useState<number>(0);
  const [receiving, setReceiving] = useState(false);
  const [status, setStatus] = useState("Arduino no conectado");

  // 🧠 Mensaje legal / de recomendación
  const disclaimer =
    "⚠️ Esta app es únicamente de recomendación.\n" +
    "No realiza ningún diagnóstico psicológico o médico.\n" +
    "Su propósito es recreativo y orientativo para el usuario.";

  // 🧩 Simular conexión con Arduino
  const connectToArduino = () => {
    setIsConnected(true);
    setStatus("Conectado al módulo simulado (Arduino)");
    Alert.alert("Conexión simulada", "Conectado al Arduino (modo prueba).");
  };

  // 🔢 Simular datos (1–30)
  const simulateIncomingData = () => {
    if (!isConnected) {
      Alert.alert("No conectado", "Primero conecta el Arduino.");
      return;
    }

    setReceiving(true);
    setScore(0);
    setStatus("Recibiendo datos...");
    let counter = 0;

    const interval = setInterval(() => {
      counter += 1;
      setScore(counter);

      // Detener al llegar a 30
      if (counter >= 30) {
        clearInterval(interval);
        setReceiving(false);
        setStatus("Prueba completada");
        evaluarResultado(counter);
      }
    }, 400); // cada 0.4 segundos (ajusta si quieres más rápido o lento)
  };

  // 🧮 Evaluar resultado psicomotriz
  const evaluarResultado = (puntos: number) => {
    if (puntos >= 20) {
      Alert.alert(
        "Excelente coordinación 👏",
        "Tu desempeño psicomotriz se encuentra dentro del rango normal."
      );
    } else {
      Alert.alert(
        "Atención recomendada 🧩",
        "Te recomendamos acudir con un especialista para una evaluación psicomotriz."
      );
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.disclaimer}>{disclaimer}</Text>
      <Text style={styles.status}>{status}</Text>

      {!isConnected ? (
        <Button title="Conectar Arduino (Simulado)" onPress={connectToArduino} />
      ) : (
        <Button
          title="Iniciar prueba psicomotriz"
          onPress={simulateIncomingData}
          disabled={receiving}
        />
      )}

      <View style={styles.resultBox}>
        <Text style={styles.label}>Conteo actual:</Text>
        <Text style={styles.score}>{score}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8fbff",
  },
  disclaimer: {
    textAlign: "center",
    marginBottom: 20,
    fontSize: 14,
    color: "#53677e",
  },
  status: {
    fontSize: 16,
    marginVertical: 10,
    color: "#0a3d91",
  },
  resultBox: {
    marginTop: 30,
    padding: 20,
    borderWidth: 1,
    borderColor: "#53677e",
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 16,
    color: "#0a3d91",
  },
  score: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#0a3d91",
  },
});
