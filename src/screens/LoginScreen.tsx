import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import { setupDatabase, insertUser, getUser } from "../database/db";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

type Props = NativeStackScreenProps<any>;

export default function LoginScreen({ navigation }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Crear tabla cuando inicia la app
  useEffect(() => {
    const initDB = async () => {
      try {
        await setupDatabase();
      } catch (error) {
        console.error("Error al configurar la base de datos:", error);
      }
    };
    initDB();
  }, []);

  // 🔐 Función para manejar el login
  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Por favor completa todos los campos");
      return;
    }

    try {
      // Buscar usuario
      const user = await getUser(username, password);

      if (user.length > 0) {
        Alert.alert("Bienvenido", `Hola ${username}`);
        navigation.replace("Home");
      } else {
        // Si no existe, lo creamos
        await insertUser(username, password);
        Alert.alert("Cuenta creada", "Tu usuario ha sido registrado. Intenta iniciar sesión.");
      }
    } catch (error) {
      console.error("Error al manejar el login:", error);
      Alert.alert("Error", "Hubo un problema al procesar tu solicitud.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>
      <TextInput
        style={styles.input}
        placeholder="Usuario"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Button title="Entrar" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 26, textAlign: "center", marginBottom: 25 },
  input: {
    borderWidth: 1,
    borderColor: "#53677e",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
  },
});

  
