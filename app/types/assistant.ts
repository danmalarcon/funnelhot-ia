// src/types/assistant.ts

// Opciones cerradas para evitar errores de escritura (Enums o Union Types)
export type Language = 'Español' | 'Inglés' | 'Portugués'; // [cite: 44]
export type Tone = 'Formal' | 'Casual' | 'Profesional' | 'Amigable'; // [cite: 45]

// La estructura de la configuración de respuestas
export interface ResponseLength {
  short: number;
  medium: number;
  long: number;
} // [cite: 47, 48]

// La interfaz principal del Asistente
export interface Assistant {
  id: string;            // Identificador único
  name: string;          // Nombre del asistente [cite: 43]
  language: Language;    // Idioma [cite: 44]
  tone: Tone;            // Tono [cite: 45]
  responseLength: ResponseLength; // Configuración de respuestas [cite: 47]
  audioEnabled: boolean; // Habilitación de audio [cite: 49]
  rules?: string;        // Reglas o prompts para el entrenamiento [cite: 134]
}

// Interfaz para el chat simulado (Lección 5)
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}