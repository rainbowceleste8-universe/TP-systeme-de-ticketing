import { Component } from '@angular/core';
import { GeoService } from '../geo-service';

@Component({
  selector: 'app-liste-des-demandes',
  imports: [],
  templateUrl: './liste-des-demandes.html',
  styleUrl: './liste-des-demandes.scss',
})
export class ListeDesDemandes {

  demandes: any[] = [];
  loading = false;
  error: string | null = null;

  constructor(private geoService: GeoService) {
    this.chargerDemandes();
  }

  chargerDemandes() {
    this.loading = true;
    this.error = null;

    this.geoService.getDemandes().subscribe({
      next: (response) => {
        this.demandes = response.demandes || [];
        console.log (response.demandes);
        this.loading = false;
      },
      
      error: (err) => {
        console.error('Erreur GET demandes :', err);
        this.error = 'Impossible de charger les demandes';
        this.loading = false;
      }
    });
  }
}
