"use client";

import { useAssistants } from './hooks/useAssistants'; 
import { AssistantCard } from './components/AssistantCard';
import { Assistant } from './types/assistant';
import { AssistantModal } from './components/AssistantModal';
import { useState } from 'react';

export default function Home() {
  // 1. Extraemos las funciones del hook
  const { assistants, loading, deleteAssistant, addAssistant, updateAssistant } = useAssistants();
  
  // 2. Estados para el Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // ESTA ES LA LÍNEA QUE FALTABA:
  const [selectedAssistant, setSelectedAssistant] = useState<Assistant | null>(null);

  // Función para cuando haces clic en el botón EDITAR de una tarjeta
  const handleEdit = (assistant: Assistant) => {
    setSelectedAssistant(assistant); // Guardamos cuál queremos editar
    setIsModalOpen(true);            // Abrimos el modal
  };

  // Función para cuando haces clic en el botón CREAR NUEVO
  const handleCreate = () => {
    setSelectedAssistant(null);      // Nos aseguramos de que el modal esté vacío
    setIsModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Encabezado */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Asistentes IA</h1>
            <p className="text-gray-500 mt-1">Gestiona y entrena tus agentes virtuales</p>
          </div>
          <button
            onClick={handleCreate}
            className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors shadow-lg flex items-center gap-2"
          >
            <span>+</span> Crear Asistente
          </button>
        </div>

        {/* Estado de Carga */}
        {loading && (
          <div className="text-center py-20 text-gray-500">Cargando asistentes...</div>
        )}

        {/* Lista de Asistentes */}
        {!loading && assistants.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assistants.map((assistant) => (
              <AssistantCard 
                key={assistant.id} 
                assistant={assistant} 
                onDelete={deleteAssistant}
                onEdit={handleEdit} // Pasamos la función de editar
              />
            ))}
          </div>
        )}

        {/* Estado Vacío */}
        {!loading && assistants.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <div className="text-6xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold text-gray-900">No hay asistentes aún</h3>
            <p className="text-gray-500 mb-6">Comienza creando tu primer asistente de IA.</p>
            <button
              onClick={handleCreate}
              className="text-blue-600 font-medium hover:underline"
            >
              Crear uno ahora
            </button>
          </div>
        )}
      </div>

      {/* 3. El Modal Conectado para Crear y Editar */}
      <AssistantModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setSelectedAssistant(null); // Limpiamos la selección al cerrar
        }} 
        // Si hay un asistente seleccionado, usamos update, si no, usamos add
        onSave={selectedAssistant ? updateAssistant : addAssistant} 
        initialData={selectedAssistant} 
      />
    </main>
  );
}