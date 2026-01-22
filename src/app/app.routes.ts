import { Routes } from '@angular/router';
import { TicketForm } from './ticket-form/ticket-form';
import { ListeDesDemandes } from './liste-des-demandes/liste-des-demandes';

export const routes: Routes = [
    {
        path: '',
        component: TicketForm
    },
    {
        path: 'Mes demandes',
        component: ListeDesDemandes
    }
];
