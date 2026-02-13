import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { PortfolioComponent } from './pages/portfolio/portfolio';
import { ContactComponent } from './pages/contact/contact';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'sobre-mi', component: About },
    { path: 'portfolio', component: PortfolioComponent },
    { path: 'contacto', component: ContactComponent },
    // Si ponen cualquier otra cosa, que vayan al home
    { path: '**', redirectTo: '' }
];
