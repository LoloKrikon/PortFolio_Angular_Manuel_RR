import { Component } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { Footer } from '../../shared/footer/footer';

@Component({
  selector: 'app-about',
  imports: [Footer],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  constructor(public languageService: LanguageService) { }

  // Muestro una alerta sencilla para que vean el correo sin líos de abrir Outlook ni nada
  showEmail() {
    alert('Mi correo de contacto:\nloloricoruizz12@gmail.com');
  }
}
