import { Component, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { isPlatformBrowser, CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {
  isDarkMode = true; // Empiezo en modo oscuro que mola más

  // Inyecto el Router para poder hacer el botón de "Volver" si no estoy en inicio
  constructor(@Inject(PLATFORM_ID) private platformId: Object, public languageService: LanguageService, public router: Router) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Miro si antes había guardado el tema en el navegador
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        this.isDarkMode = savedTheme === 'dark';
      }
      this.applyTheme();
    }
  }

  // Cambio el tema y lo guardo
  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
    }
  }

  // Cambio el idioma usando el servicio
  toggleLanguage(lang: 'es' | 'en'): void {
    this.languageService.changeLanguage(lang);
  }

  // Aplico la clase al body para que cambie todo
  private applyTheme(): void {
    const body = document.body;
    if (this.isDarkMode) {
      body.setAttribute('data-bs-theme', 'dark');
    } else {
      body.setAttribute('data-bs-theme', 'light');
    }
  }
}
