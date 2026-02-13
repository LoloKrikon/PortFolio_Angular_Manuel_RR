import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../models/project.interface';
import { LanguageService } from '../../services/language.service';

@Component({
    selector: 'app-project-card',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './project-card.html',
    styleUrl: './project-card.css'
})
export class ProjectCardComponent {
    // El @Input es para que el padre me pase el proyecto
    @Input() project!: Project;

    constructor(public languageService: LanguageService) { }
}
