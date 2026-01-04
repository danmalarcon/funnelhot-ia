# Módulo de Gestión de Asistentes IA - Funnelhot

Este proyecto es una solución técnica desarrollada con **Next.js (App Router)** y **TypeScript** para la gestión y entrenamiento de agentes virtuales.

## 🛠️ Tecnologías Utilizadas
- **Framework**: Next.js 14+ (App Router)
- **Lenguaje**: TypeScript para robustez del código.
- **Estilos**: Tailwind CSS (enfocado en una UI limpia y moderna).
- **Persistencia**: LocalStorage API para mantener los datos entre sesiones.
- **Iconos**: Lucide React / Heroicons.

## 💡 Decisiones Técnicas
1. **Custom Hooks**: Se implementó `useAssistants` para centralizar la lógica del CRUD y la persistencia. Esto permite que los componentes sean más limpios y solo se encarguen de la UI.
2. **Componentes Controlados**: Los formularios y áreas de texto usan el estado de React para validaciones en tiempo real (especialmente el paso 2 del modal para asegurar el 100% de la suma).
3. **Optimización**: Se utilizó `useCallback` en las funciones del hook para evitar re-renderizados innecesarios en componentes profundos.
4. **UX de Chat**: Se implementó un delay simulado de 800ms para emular el tiempo de respuesta de una IA real, mejorando la experiencia del usuario.

## 🚀 Cómo correr el proyecto
1. Clonar el repositorio.
2. Instalar dependencias: `npm install`
3. Correr en desarrollo: `npm run dev`
4. Abrir [http://localhost:3000](http://localhost:3000)