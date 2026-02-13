import { Injectable, signal, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Language = 'es' | 'en';

@Injectable({
    providedIn: 'root'
})
export class LanguageService {

    // Variable para saber el idioma actual. Uso signal porque es lo nuevo de Angular
    currentLang = signal<Language>('es');

    // Aquí guardo todas las traducciones.
    // Lo hago en un objeto en vez de un JSON externo para no complicarme con peticiones HTTP
    translations = {
        es: {
            NAV: {
                HOME: 'Inicio',
                ABOUT: 'Sobre Mí',
                PROJECTS: 'Proyectos',
                CONTACT: 'Contacto'
            },
            HOME: {
                ROLE: 'Desarrollador Web & Futuro Experto en Ciberseguridad',
                CTA: 'Conóceme más'
            },
            ABOUT: {
                TITLE: 'Mi Historia',
                SECT1_TITLE: 'Los Inicios',
                SECT1_TEXT: 'Desde pequeño siempre me han atraído los ordenadores. No solo jugaba, sino que intentaba entender cómo funcionaban y empecé a aprender programación básica por mi cuenta.',
                SECT2_TITLE: 'Formación',
                SECT2_TEXT: 'Estudié el Grado Medio de SMR para tener una buena base de sistemas y hardware. Ahora estoy terminando el Superior de DAW para especializarme en el desarrollo de software (Java, PHP, Angular...).',
                SECT3_TITLE: 'Ciberseguridad',
                SECT3_TEXT: 'Es mi principal interés. Además de programar, me estoy formando en ciberseguridad y practico habitualmente en entornos como Hack The Box para mejorar mis habilidades.',
                SUMMARY_TITLE: 'Resumen',
                SUMMARY_TEXT: 'Soy muy constante: cuando tengo un problema no paro hasta solucionarlo. Me considero una persona autodidacta con muchas ganas de seguir aprendiendo.',
                CONNECT: 'Hablemos'
            },
            CONTACT: {
                TITLE: 'Contacta Conmigo',
                NAME: 'Nombre',
                EMAIL: 'Correo',
                MSG: 'Mensaje',
                SEND: 'Enviar',
                SUCCESS: '¡Mensaje enviado!',
                ERROR_NAME: 'Pon tu nombre',
                ERROR_EMAIL: 'El correo no vale',
                ERROR_MSG: 'Escribe algo más largo (mínimo 10 letras)'
            },
            PROJECT_CARD: {
                VIEW: 'Ver Proyecto',
                VIEW_DEMO: 'Ver página web'
            }
        },
        en: {
            NAV: {
                HOME: 'Home',
                ABOUT: 'About Me',
                PROJECTS: 'Projects',
                CONTACT: 'Contact'
            },
            HOME: {
                ROLE: 'Web Developer & Future Cybersecurity Expert',
                CTA: 'Get to know me'
            },
            ABOUT: {
                TITLE: 'My Story',
                SECT1_TITLE: 'The Beginning',
                SECT1_TEXT: 'Since I was little, I have always been attracted to computers. I didn\'t just play games, but tried to understand how they worked and started learning basic programming on my own.',
                SECT2_TITLE: 'Education',
                SECT2_TEXT: 'I studied the SMR Vocational Training to have a good foundation in systems and hardware. Now I am finishing the DAW Higher Degree to specialize in software development (Java, PHP, Angular...).',
                SECT3_TITLE: 'Cybersecurity',
                SECT3_TEXT: 'It is my main interest. Besides programming, I am training in cybersecurity and regularly practice in environments like Hack The Box to improve my skills.',
                SUMMARY_TITLE: 'Summary',
                SUMMARY_TEXT: 'I am very persistent: when I have a problem, I don\'t stop until I solve it. I consider myself a self-taught person eager to continue learning.',
                SUMMARY_BTN: 'Connect',
                CONNECT: 'Let\'s Talk'
            },
            CONTACT: {
                TITLE: 'Contact Me',
                NAME: 'Name',
                EMAIL: 'Email',
                MSG: 'Message',
                SEND: 'Send',
                SUCCESS: 'Message sent!',
                ERROR_NAME: 'Name is required',
                ERROR_EMAIL: 'Invalid email',
                ERROR_MSG: 'Write something longer (min 10 chars)'
            },
            PROJECT_CARD: {
                VIEW: 'View Project',
                VIEW_DEMO: 'View Website'
            }
        }
    };

    constructor(@Inject(PLATFORM_ID) private platformId: Object) {
        // Compruebo si estoy en el navegador para poder usar el localStorage
        if (isPlatformBrowser(this.platformId)) {
            const savedLang = localStorage.getItem('lang') as Language;
            // Si hay algo guardado que sea válido, lo pongo
            if (savedLang === 'es' || savedLang === 'en') {
                this.currentLang.set(savedLang);
            }
        }
    }

    // Método para cambiar el idioma y guardarlo para la próxima vez
    changeLanguage(lang: Language) {
        this.currentLang.set(lang);
        if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('lang', lang);
        }
    }

    // Esto es para sacar los textos más fácil
    get t() {
        return this.translations[this.currentLang()];
    }
}
