"use client";

import { useState, useEffect, useCallback } from 'react';
import { Assistant } from '../types/assistant';

const STORAGE_KEY = 'funnelhot_assistants_v1';

export function useAssistants() {
  const [assistants, setAssistants] = useState<Assistant[]>([]);
  const [loading, setLoading] = useState(true);

  // Cargar datos del localStorage al iniciar
  useEffect(() => {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (storedData) {
      setAssistants(JSON.parse(storedData));
    }
    setLoading(false);
  }, []);

  // Guardar en localStorage cada vez que cambie la lista
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(assistants));
    }
  }, [assistants, loading]);

  const addAssistant = (newAssistant: Assistant) => {
    setAssistants((prev) => [...prev, newAssistant]);
  };

  const updateAssistant = (updatedAssistant: Assistant) => {
    setAssistants((prev) =>
      prev.map((asst) => (asst.id === updatedAssistant.id ? updatedAssistant : asst))
    );
  };

  const deleteAssistant = (id: string) => {
    setAssistants((prev) => prev.filter((asst) => asst.id !== id));
  };

  // Función para obtener un asistente específico por su ID
  const getAssistantById = useCallback((id: string) => {
    // Intentamos buscar en el estado o directamente en el storage para mayor seguridad
    const storedData = localStorage.getItem(STORAGE_KEY);
    const list: Assistant[] = storedData ? JSON.parse(storedData) : assistants;
    return list.find((a) => a.id === id);
  }, [assistants]);

  return {
    assistants,
    loading,
    addAssistant,
    updateAssistant,
    deleteAssistant,
    getAssistantById
  };
}