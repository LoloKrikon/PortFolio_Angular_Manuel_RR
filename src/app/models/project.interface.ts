export enum ProjectCategory {
    APP_WEB = 'App Web',
    APP_DESKTOP = 'Aplicación de Escritorio',
    DESIGN = 'Diseño',
    CYBERSECURITY = 'Ciberseguridad',
    SYSTEMS = 'Sistemas'
}

export interface Project {
    id: number;
    title: string;
    description: { es: string, en: string };
    image: string;
    link: string;
    demoLink?: string;
    tags: string[];
    category: ProjectCategory;
}
