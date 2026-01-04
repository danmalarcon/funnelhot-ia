import React from 'react';
import { Assistant } from '@/types/assistant'; // Asegúrate que esta ruta coincida con donde creaste tus tipos
import Link from 'next/link';

interface AssistantCardProps {
  assistant: Assistant;
  onDelete: (id: string) => void;
  onEdit: (assistant: Assistant) => void;
}

export const AssistantCard = ({ assistant, onDelete, onEdit }: AssistantCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      {/* Encabezado de la tarjeta: Nombre e Idioma */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{assistant.name}</h3>
          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mt-1">
            {assistant.language}
          </span>
        </div>
        {/* Badge del Tono */}
        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
          {assistant.tone}
        </span>
      </div>

      {/* Barra separadora visual */}
      <div className="border-t border-gray-100 my-4"></div>

      {/* Botones de Acción [cite: 17] */}
      <div className="flex gap-2 mt-4">
        {/* Botón Editar (Simulado por ahora) */}
        <button 
          onClick={() => onEdit(assistant)}
          className="flex-1 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
        >
          Editar
        </button>

        {/* Botón Entrenar - Usa Link de Next.js para navegar */}
        <Link 
          href={`/assistant/${assistant.id}`} 
          className="flex-1 px-3 py-2 text-sm font-medium text-center text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
        >
          Entrenar
        </Link>

        {/* Botón Eliminar */}
        <button 
          onClick={() => {
             if(confirm('¿Estás seguro de eliminar este asistente?')) { // [cite: 75]
               onDelete(assistant.id);
             }
          }}
          className="px-3 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg border border-red-200 transition-colors"
          title="Eliminar"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};