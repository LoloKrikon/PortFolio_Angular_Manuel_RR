import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { Project } from '../../models/project.interface';
import { ProjectCardComponent } from '../../shared/project-card/project-card';


@Component({
    selector: 'app-portfolio',
    standalone: true,
    imports: [CommonModule, ProjectCardComponent],
    templateUrl: './portfolio.html',
    styleUrl: './portfolio.css'
})
export class PortfolioComponent implements OnInit {
    projects: Project[] = [];

    // Servicio datos
    constructor(private portfolioService: PortfolioService) { }

    // Cargar proyectos
    ngOnInit(): void {
        this.projects = this.portfolioService.getProjects();
    }
}
