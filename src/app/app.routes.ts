import { Routes } from '@angular/router';


export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./ticket-form/ticket-form').then(m => m.TicketForm) 
    },
    {
        path: 'ListeDesDemandes',
        loadComponent: () => import('./liste-des-demandes/liste-des-demandes').then(m => m.ListeDesDemandes)
    }
];
