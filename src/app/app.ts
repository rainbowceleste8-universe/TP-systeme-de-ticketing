import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './menu/menu';
import { TicketForm } from './ticket-form/ticket-form';
import { ListeDesDemandes } from './liste-des-demandes/liste-des-demandes';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu, TicketForm, ListeDesDemandes],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('TP-systeme-de-ticketing');
}
