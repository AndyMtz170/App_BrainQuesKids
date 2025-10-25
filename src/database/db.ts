import * as SQLite from "expo-sqlite";

// Abre o crea la base de datos local
export const db = SQLite.openDatabaseSync("users.db");

// Crear tabla de usuarios si no existe
export const setupDatabase = async (): Promise<void> => {
  await db.withTransactionAsync(async () => {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
      );
    `);
  });
};

// Insertar usuario nuevo
export const insertUser = async (username: string, password: string): Promise<void> => {
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      "INSERT INTO users (username, password) VALUES (?, ?);",
      [username, password]
    );
  });
};

// Buscar usuario por username y password
export const getUser = async (username: string, password: string) => {
  const result = await db.getAllAsync<{
    id: number;
    username: string;
    password: string;
  }>(
    "SELECT * FROM users WHERE username = ? AND password = ?;",
    [username, password]
  );
  return result;
};




