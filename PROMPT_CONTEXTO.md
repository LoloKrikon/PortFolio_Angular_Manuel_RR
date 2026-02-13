# Prompt: Contexto Completo del Proyecto Angular (Estilo Senior/Estudiante Avanzado)

Copia y pega este texto en cualquier IA (ChatGPT, Claude, etc.) para que entienda perfectly cómo está construido tu proyecto:

***

**CONTEXTO DEL PROYECTO: PORTFOLIO PROFESIONAL EN ANGULAR (V18+)**

Actúa como un desarrollador experto que acaba de unirse al equipo. Necesito que entiendas la estructura y funcionamiento de este proyecto Angular (SPA).

**1. Resumen General:**
Es un portfolio personal desarrollado en Angular utilizando **Standalone Components**. El código sigue estrictamente principios de **Clean Code**, **Tipado Fuerte** (sin `any`) y manejo de errores. Imita el estilo de un estudiante de Grado Superior muy diligente.

**2. Estructura de Carpetas Clave (`src/app`):**
- **`app.routes.ts`**: Define la navegación.
- **`pages/`**:
  - `home/`: Inicio con animación (canvas).
  - `about/`: Biografía. (Nota: Se eliminó código legacy de video).
  - `portfolio/`: Renderiza proyectos desde `PortfolioService`.
  - `contact/`: Formulario Reactivo con validaciones.
- **`shared/`**:
  - `navbar/`: Incluye lógica de **Cambio de Tema (Dark/Light)** con persistencia en `localStorage`.
  - `footer/`: Pie de página.
  - `project-card/`: Componente tonto (dump component) que recibe datos vía `@Input`.
- **`models/`**:
  - `project.interface.ts`: Define la interfaz `Project` y el enum `ProjectCategory`. **Tipado Estricto**.
- **`services/`**:
  - `portfolio.service.ts`: Gestiona los datos. Implementa **Caché en LocalStorage** para funcionamiento offline y manejo de errores con `try/catch`.

**3. Características Técnicas Avanzadas (Requisitos Cumplidos):**
- **TypeScript Estricto**: Uso obligatorio de Interfaces y Enums. Prohibido `any`.
- **Persistencia de Datos (Tema 14)**:
  - **Preferencias**: El tema (oscuro/claro) se guarda en `localStorage`.
  - **Offline**: Los proyectos se guardan en caché local por si falla la red.
- **Manejo de Errores**: Bloques `try/catch` en servicios críticos.
- **Arquitectura**: Separación clara entre Vistas (Pages), Lógica (Services) y Modelos (Models).

**4. Estilo de Código ("Humanizado"):**
- Comentarios en español, breves y directos (ej: "// Guardamos en caché por si se va internet").
- Sin sobre-ingeniería innecesaria. Código legible y ordenado.

**Documentación:**
Existe un archivo `DOCUMENTACION_TECNICA.md` que detalla las decisiones de diseño.

**Instrucciones para la IA:**
Usa este contexto para responder a cualquier pregunta futura. El objetivo es mantener este nivel de calidad técnica (Senior/Estudiante Avanzado) sin romper la arquitectura establecida.

***
