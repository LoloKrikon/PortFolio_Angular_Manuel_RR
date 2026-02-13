import { Component } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './contact.html',
    styleUrl: './contact.css'
})
export class ContactComponent {
    contactForm: FormGroup;
    submitted = false;
    successMessage = '';

    constructor(private fb: FormBuilder, public languageService: LanguageService) {
        // Validación básica
        this.contactForm = this.fb.group({
            name: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            message: ['', Validators.required]
        });
    }

    onSubmit() {
        this.submitted = true;

        if (this.contactForm.valid) {
            console.log('Enviado:', this.contactForm.value);
            // TODO: Tengo que aprender Node.js para hacer que esto envíe un email de verdad
            this.successMessage = this.languageService.t.CONTACT.SUCCESS;
            this.contactForm.reset();
            this.submitted = false;

            // Quito el mensaje a los 5 segundos
            setTimeout(() => this.successMessage = '', 5000);
        }
    }
}
