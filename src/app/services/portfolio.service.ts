import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Project, ProjectCategory } from '../models/project.interface';

@Injectable({
    providedIn: 'root'
})
export class PortfolioService {

    private readonly STORAGE_KEY = 'portfolio_projects_cache';

    // Lista de proyectos que he hecho
    // Lo pongo aquí "a fuego" porque aún no tengo un backend real
    // demoLink es un campo opcional (? en la interfaz) para los que tienen web pública
    private projects: Project[] = [
        {
            id: 1,
            title: 'Omnilog',
            description: {
                es: 'pokedex de peliculas y videjuegos',
                en: 'pokedex of movies and videogames'
            },
            image: 'https://placehold.co/600x400?text=Omnilog',
            link: 'https://github.com/LoloKrikon/Pokelolo',
            tags: ['Angular', 'API REST', 'Bootstrap'],
            category: ProjectCategory.APP_WEB
        },
        {
            id: 2,
            title: 'Mi Portfolio',
            description: {
                es: 'Esta web que estás viendo. Hecha con Angular y mucho cariño.',
                en: 'This website. Made with Angular and love.'
            },
            image: 'https://placehold.co/600x400?text=Portfolio',
            link: 'https://github.com/LoloKrikon/PortFolio_Angular_Manuel_RR',
            tags: ['Angular', 'TypeScript', 'CSS'],
            category: ProjectCategory.DESIGN
        },
        {
            id: 3,
            title: 'ParkWay (Proyecto Final)',
            description: {
                es: 'Red social para encontrar sitio. Es el proyecto final del curso.',
                en: 'Social network to find parking. Final course project.'
            },
            image: 'https://placehold.co/600x400?text=ParkWay',
            link: 'https://github.com/LoloKrikon/ProyectoFinalParkWay',
            demoLink: 'https://parkway-c842c.web.app/logeo.html',
            tags: ['JavaScript', 'Firebase', 'Leaflet'],
            category: ProjectCategory.APP_WEB
        },
        {
            id: 4,
            title: 'Consulta de IPs (Java)',
            description: {
                es: 'Aplicación de escritorio en Java. Te deja buscar IPs y si te registras guarda el historial. Conecta con MySQL.',
                en: 'Desktop application in Java. Allows searching for IPs and if you register it saves the history. Connects with MySQL.'
            },
            image: 'https://placehold.co/600x400?text=Java+IP+App',
            link: 'https://github.com/DaGuz06/proyectoAppJava',
            tags: ['Java', 'Swing', 'MySQL'],
            category: ProjectCategory.APP_DESKTOP
        }
    ];

    constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

    // Devuelvo los proyectos
    getProjects(): Project[] {
        try {
            // Intento guardar en caché para que cargue más rápido la próxima vez
            this.saveToCache(this.projects);
            return this.projects;
        } catch (error) {
            console.error('Ha pasado algo raro:', error);
            return this.getFromCache();
        }
    }

    // Guardo en localStorage para que no se pierda si recargo
    private saveToCache(data: Project[]): void {
        if (isPlatformBrowser(this.platformId)) {
            try {
                localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
            } catch (e) {
                console.log('No se pudo guardar, igual tienes el almacenamiento lleno.');
            }
        }
    }

    // Recupero lo guardado
    private getFromCache(): Project[] {
        if (isPlatformBrowser(this.platformId)) {
            const cached = localStorage.getItem(this.STORAGE_KEY);
            if (cached) {
                return JSON.parse(cached);
            }
        }
        return [];
    }
}
