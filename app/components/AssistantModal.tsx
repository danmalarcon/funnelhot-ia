import React, { useState, useEffect } from 'react';
import { Assistant, Language, Tone } from '../types/assistant';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (assistant: Assistant) => void;
  initialData?: Assistant | null; // Esta prop nos dice si estamos editando
}

export const AssistantModal = ({ isOpen, onClose, onSave, initialData }: Props) => {
  const [step, setStep] = useState(1);

  // Estado inicial del formulario
  const [formData, setFormData] = useState({
    name: '',
    language: 'Español' as Language,
    tone: 'Amigable' as Tone,
    short: 30,
    medium: 50,
    long: 20,
    audioEnabled: false
  });

  // 1. EL OBSERVADOR (useEffect): 
  // Si initialData tiene algo, llenamos el formulario. Si no, lo limpiamos.
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        language: initialData.language,
        tone: initialData.tone,
        short: initialData.responseLength.short,
        medium: initialData.responseLength.medium,
        long: initialData.responseLength.long,
        audioEnabled: initialData.audioEnabled
      });
    } else {
      // Valores por defecto para crear uno nuevo
      setFormData({
        name: '',
        language: 'Español',
        tone: 'Amigable',
        short: 30,
        medium: 50,
        long: 20,
        audioEnabled: false
      });
    }
  }, [initialData, isOpen]); // Se ejecuta cada vez que abres el modal o cambias el asistente seleccionado

  if (!isOpen) return null;

  const handleNext = () => {
    if (formData.name.length < 3) {
      alert("El nombre debe tener al menos 3 caracteres");
      return;
    }
    setStep(2);
  };

  const handleSave = () => {
    const total = formData.short + formData.medium + formData.long;
    if (total !== 100) {
      alert(`La suma debe ser 100%. Actualmente es ${total}%`);
      return;
    }

    const assistantData: Assistant = {
      // Si estamos editando, mantenemos el ID original. Si no, creamos uno nuevo.
      id: initialData ? initialData.id : Date.now().toString(),
      name: formData.name,
      language: formData.language,
      tone: formData.tone,
      responseLength: {
        short: formData.short,
        medium: formData.medium,
        long: formData.long
      },
      audioEnabled: formData.audioEnabled,
      rules: initialData?.rules || "" // Importante: no borrar las reglas de entrenamiento al editar
    };

    onSave(assistantData);
    onClose();
    setStep(1); 
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        
        {/* Cabecera dinámica */}
        <div className="p-6 border-b border-gray-100 bg-gray-50">
          <h2 className="text-xl font-bold">
            {initialData ? 'Editar Asistente' : 'Nuevo Asistente'} - Paso {step}
          </h2>
        </div>

        <div className="p-6">
          {step === 1 ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">Nombre del Asistente</label>
                <input 
                  type="text" 
                  className="w-full border p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Ej. Soporte Ventas"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">Idioma</label>
                <select 
                  className="w-full border p-2.5 rounded-lg"
                  value={formData.language}
                  onChange={(e) => setFormData({...formData, language: e.target.value as Language})}
                >
                  <option value="Español">Español</option>
                  <option value="Inglés">Inglés</option>
                  <option value="Portugués">Portugués</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
               <p className="text-sm text-gray-500 mb-2">Configura la longitud de respuestas (Total 100%)</p>
               <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-bold text-gray-400">Cortas</label>
                    <input type="number" className="w-full border p-2 rounded" value={formData.short} onChange={(e) => setFormData({...formData, short: Number(e.target.value)})}/>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400">Medias</label>
                    <input type="number" className="w-full border p-2 rounded" value={formData.medium} onChange={(e) => setFormData({...formData, medium: Number(e.target.value)})}/>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400">Largas</label>
                    <input type="number" className="w-full border p-2 rounded" value={formData.long} onChange={(e) => setFormData({...formData, long: Number(e.target.value)})}/>
                  </div>
               </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-gray-50 flex justify-between">
          <button 
            onClick={() => { onClose(); setStep(1); }} 
            className="text-gray-500 font-medium hover:text-gray-700"
          >
            Cancelar
          </button>
          
          <div className="flex gap-2">
            {step === 2 && (
              <button onClick={() => setStep(1)} className="px-4 py-2 text-blue-600 font-medium">Atrás</button>
            )}
            <button 
              onClick={step === 1 ? handleNext : handleSave} 
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors"
            >
              {step === 1 ? 'Siguiente' : (initialData ? 'Guardar Cambios' : 'Crear Asistente')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};