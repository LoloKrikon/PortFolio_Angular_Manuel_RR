# 🚀 Portafolio Personal en Angular

¡Bienvenido a mi portafolio personal! Esta aplicación web está construida con **Angular 21** y **Bootstrap 5**, diseñada para mostrar mis proyectos, habilidades y experiencia profesional de una manera moderna y responsiva.

## 🌟 Características Principales

*   **Diseño Responsivo:** Adaptado para funcionar perfectamente en móviles, tablets y escritorio.
*   **Navegación Fluida:** SPA (Single Page Application) rápida y sin recargas gracias al enrutamiento de Angular.
*   **Secciones Dinámicas:**
    *   **Inicio:** Presentación personal destacada.
    *   **Sobre Mí:** Información sobre mi trayectoria y habilidades.
    *   **Portafolio:** Galería de proyectos con tarjetas detalladas.
    *   **Contacto:** Formulario y enlaces a redes sociales.
*   **Componentes Reutilizables:** Arquitectura modular con componentes para Navbar, Footer y Tarjetas de Proyecto.
*   **Internacionalización (i18n):** Soporte para cambio de idioma (Español/Inglés).

## 🛠️ Tecnologías Utilizadas

*   **[Angular](https://angular.io/)** (v21) - Framework principal.
*   **[Bootstrap](https://getbootstrap.com/)** (v5.3) - Estilos y diseño responsivo.
*   **[Bootstrap Icons](https://icons.getbootstrap.com/)** - Iconografía.
*   **[RxJS](https://rxjs.dev/)** - Programación reactiva.
*   **TypeScript** - Lógica de la aplicación robusta y tipada.

## 📂 Estructura del Proyecto

El proyecto sigue una estructura limpia y organizada:

```
src/app/
├── pages/          # Vistas principales (Vistas)
│   ├── home/       # Página de inicio
│   ├── about/      # Página "Sobre Mí"
│   ├── portfolio/  # Catálogo de proyectos
│   └── contact/    # Página de contacto
├── shared/         # Componentes reutilizables
│   ├── navbar/     # Barra de navegación superior
│   ├── footer/     # Pie de página
│   └── project-card/ # Tarjeta individual de proyecto
├── services/       # Servicios para lógica de negocio y datos
└── models/         # Interfaces y tipos de datos
```

## 🚀 Cómo Ejecutar el Proyecto

Sigue estos pasos para correr el proyecto en tu entorno local:

### Prerrequisitos
Asegúrate de tener instalado [Node.js](https://nodejs.org/) (versión LTS recomendada) y [Angular CLI](https://angular.io/cli).

### Instalación
1.  Clona este repositorio:
    ```bash
    git clone https://github.com/LoloKrikon/PortFolio_Angular_Manuel_RR.git
    ```
2.  Navega a la carpeta del proyecto:
    ```bash
    cd PortFolio_Angular_Manuel_RR
    ```
3.  Instala las dependencias:
    ```bash
    npm install
    ```

### Ejecutar Servidor de Desarrollo
Ejecuta el siguiente comando para iniciar el servidor local:

```bash
ng serve
```
o
```bash
npm start
```

Abre tu navegador y visita `http://localhost:4200/`. La aplicación se recargará automáticamente si realizas cambios en el código.

## 📦 Construcción para Producción

Para generar los archivos optimizados para producción:

```bash
ng build
```
Los archivos generados se guardarán en la carpeta `dist/`.

## 👤 Autor
**Manuel RR**

*   GitHub: [@LoloKrikon](https://github.com/LoloKrikon)

