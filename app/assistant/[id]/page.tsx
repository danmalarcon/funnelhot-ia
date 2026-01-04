"use client";
import { useParams, useRouter } from 'next/navigation';
import { useAssistants } from '../../hooks/useAssistants';
import { useState, useEffect } from 'react';
import { Assistant } from '../../types/assistant';

export default function TrainingPage() {
  const { id } = useParams();
  const router = useRouter();
  const { getAssistantById, updateAssistant } = useAssistants();
  
  const [assistant, setAssistant] = useState<Assistant | undefined>(undefined);
  const [rules, setRules] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<{role: string, content: string}[]>([]);

  // Cargar datos del asistente al entrar
  useEffect(() => {
    const found = getAssistantById(id as string);
    if (found) {
      setAssistant(found);
      setRules(found.rules || "");
    }
  }, [id, getAssistantById]);

  // Guardar las instrucciones escritas
  const handleSaveRules = () => {
    if (assistant) {
      const updatedAssistant = { ...assistant, rules: rules };
      updateAssistant(updatedAssistant);
      setAssistant(updatedAssistant);
      alert("✅ ¡Entrenamiento guardado con éxito!");
    }
  };

  // Lógica del chat de prueba
  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMessages = [...messages, { role: 'user', content: chatInput }];
    setMessages(newMessages);
    setChatInput("");

    // Respuesta simulada basada en el tono
    setTimeout(() => {
      setMessages([...newMessages, { 
        role: 'assistant', 
        content: `Soy tu asistente ${assistant?.name}. He recibido tu mensaje: "${chatInput}". Responderé siguiendo mis nuevas reglas de tono ${assistant?.tone}.` 
      }]);
    }, 600);
  };

  if (!assistant) return <div className="p-10 text-center text-gray-500 font-bold">Cargando asistente...</div>;

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      {/* Barra de Navegación */}
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push('/')} className="text-blue-600 font-semibold hover:underline">
            ← Volver al inicio
          </button>
          <h1 className="text-xl font-bold text-gray-800 border-l pl-4">
            Entrenar a: <span className="text-blue-600">{assistant.name}</span>
          </h1>
        </div>
        <button 
          onClick={handleSaveRules}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95"
        >
          Guardar Entrenamiento
        </button>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* PANEL IZQUIERDO: REGLAS */}
        <section className="w-1/2 p-6 bg-white border-r flex flex-col">
          <label className="block text-sm font-black text-gray-700 uppercase mb-2">Instrucciones del Sistema</label>
          <p className="text-xs text-gray-500 mb-4">Escribe las reglas de comportamiento que debe seguir la IA.</p>
          <textarea 
            className="flex-1 w-full p-4 border-2 border-gray-100 rounded-2xl focus:border-blue-500 outline-none text-gray-800 bg-gray-50 resize-none shadow-inner leading-relaxed"
            value={rules} // Conectado al estado
            onChange={(e) => setRules(e.target.value)} // Permite escribir
            placeholder="Ej: Eres un experto en ventas. Debes ser muy amable y responder siempre en menos de 2 párrafos..."
          />
        </section>

        {/* PANEL DERECHO: CHAT DE PRUEBA */}
        <section className="w-1/2 flex flex-col bg-gray-100">
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {messages.length === 0 && (
              <div className="text-center opacity-30 mt-20">
                <p className="text-5xl mb-4">🤖</p>
                <p>Escribe un mensaje para probar el entrenamiento.</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white shadow-blue-200' 
                    : 'bg-white text-gray-800 border border-gray-200 shadow-sm'
                } shadow-md`}>
                  {m.content}
                </div>
              </div>
            ))}
          </div>

          {/* Input del Chat */}
          <form onSubmit={sendMessage} className="p-6 bg-white border-t flex gap-3">
            <input 
              type="text" 
              className="flex-1 border border-gray-300 rounded-full px-6 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-black"
              placeholder="Escribe tu mensaje aquí..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
            />
            <button type="submit" className="bg-black text-white w-12 h-12 rounded-full flex items-center justify-center hover:scale-105 transition-transform">
              ➤
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}