import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeoService {
  private baseUrl = 'https://geo.api.gouv.fr';

constructor(private http: HttpClient) {}

sendEmail(formValues: FormData):Observable<string> {
return this.http.post('http://exercice-api.loc/ticketingnad.php', formValues, {
  headers: { "Authorization": "nAcZyrqUkBTLslarANICZuiOG"},
  responseType: 'text'
  })
}

getRegions(): Observable<any[]> {
  return this.http.get<any[]>(`${this.baseUrl}/regions`);
}
      
getDepartements(codeRegion: string): Observable<any[]> {
  return this.http.get<any[]>(`${this.baseUrl}/regions/${codeRegion}/departements`);
}
    
getCommunes(codeDepartement: string): Observable<any[]> {
  return this.http.get<any[]>(`${this.baseUrl}/departements/${codeDepartement}/communes`);
}

getDemandes(): Observable<any> {
  return this.http.get<any>('http://exercice-api.loc/ticketingnad.php', {
    headers: { "Authorization": "nAcZyrqUkBTLslarANICZuiOG" }
  });
}

}
 

    


