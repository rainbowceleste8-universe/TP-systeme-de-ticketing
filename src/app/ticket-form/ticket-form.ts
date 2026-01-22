// Permet de créer un composant Angular et d’injecter ChangeDetectorRef 
import { ChangeDetectorRef, Component } from '@angular/core';
// Outils pour les formulaires réactifs : création du form, typage, validations
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

// import geo-service
// Service perso qui parle à geo.api.gouv.fr ET à ticketing.php
import { GeoService } from '../geo-service';


@Component({
  selector: 'app-ticket-form',
  imports: [ ReactiveFormsModule],
  templateUrl: './ticket-form.html',
  styleUrl: './ticket-form.scss',
})

export class TicketForm {
   // Représente ton formulaire Angular (tous les champs regroupés)
   formulaire: FormGroup;
   // Tableaux qui vont contenir les données reçues de l’API geo.api.gouv.fr
    regions: any[] = [];       
    departements: any[] = [];  
    communes: any[] = [];      

   
  constructor(private fb: FormBuilder, private monGeoService: GeoService, private cdr: ChangeDetectorRef) {
     this.formulaire = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      region: ['', [Validators.required]],
      departement: ['', [Validators.required]],
      commune: ['', [Validators.required]],
      sujet: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]],
     
    });
  


  this.monGeoService.getRegions().subscribe((data: any[]) => this.regions = data);

    this.formulaire.get('region')?.valueChanges.subscribe(code => {
      if (code) {
        this.monGeoService.getDepartements(code).subscribe((data: any[]) => {
          this.departements = data;
          this.formulaire.get('departement')?.setValue('');
          this.formulaire.get('commune')?.setValue('');
        });
      } else {
        this.departements = [];
        this.communes = [];
      }
    });

    this.formulaire.get('departement')?.valueChanges.subscribe(code => {
      if (code) {
        this.monGeoService.getCommunes(code).subscribe((data: any[]) => {
          this.communes = data;
          this.formulaire.get('commune')?.setValue('');
        });
      } else {
        this.communes = [];
      }
    });
  }

  onSubmit(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const formData = new FormData();
    Object.entries(this.formulaire.value).forEach(([key, value]) => {
      formData.append(key, value as string);
    });

    this.monGeoService.sendEmail(formData).subscribe({
      next: (response) => {
        console.log('Réponse ticketing.php :', response);
        alert('Formulaire envoyé !');
      },
      error: (err) => {
        console.error('Erreur API :', err);
        alert('Erreur lors de l’envoi (voir console).');
      }
    });
  }
}


