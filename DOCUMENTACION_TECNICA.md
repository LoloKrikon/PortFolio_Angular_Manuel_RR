# Documentación Técnica: Portfolio Angular

## 1. Estructura de Componentes
La aplicación sigue una arquitectura basada en componentes independientes (**Standalone Components**), eliminando la necesidad de `NgModules` complejos.

### Organización
- **`src/app/pages/`**: Contiene las vistas principales (Home, About, Portfolio, Contact).
- **`src/app/shared/`**: Contiene componentes reutilizables (Navbar, Footer, ProjectCard).
- **`src/app/models/`**: Define interfaces y enums para asegurar el tipado estricto.
- **`src/app/services/`**: Lógica de negocio y manejo de datos.

## 2. Tipado y TypeScript
Se ha seguido una política de **"Cero Any"**. Todos los datos están tipados.
- **`Project` (Interface)**: Define la estructura de un proyecto (id, titulo, descripción, etc.).
- **`ProjectCategory` (Enum)**: Enumera las categorías posibles (Web, Diseño, Ciberseguridad) para evitar "magic strings".

## 3. Almacenamiento Web (LocalStorage) y Persistencia
Se utiliza `localStorage` para cumplir con dos requisitos clave del Tema 14:
1.  **Preferencias de Usuario**: Se guarda el tema elegido (Oscuro/Claro) en la clave `'theme'`. Al recargar la página, se lee esta clave para mantener la preferencia.
2.  **Caché de Datos (Offline)**: El servicio `PortfolioService` guarda la lista de proyectos en la clave `'portfolio_projects_cache'`. Si la "simulación" de la API fallara, los datos se cargarían desde este almacenamiento local, permitiendo funcionalidad básica sin conexión.

## 4. Manejo de Errores
Se implementan bloques `try/catch` en `PortfolioService` para gestionar fallos en la obtención de datos o en el acceso al `localStorage` (evitando que la app se rompa si el almacenamiento está deshabilitado o lleno).

## 5. Decisiones de Diseño
- **Bootstrap 5**: Se utiliza para el `Responsive Design` y el sistema de rejilla. El cambio de tema se realiza manipulando el atributo `data-bs-theme` del `<body>`.
- **Reactive Forms**: Se eligió para el formulario de contacto por su robustez y facilidad para escalar validaciones complejas.
