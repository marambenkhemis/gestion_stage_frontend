import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Candidature, CandidatureRequest } from '../models/candidature';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CandidatureService {
  private readonly api = `${environment.apiUrl}/candidatures`;
  private readonly http = inject(HttpClient);

  createCandidature(data: CandidatureRequest): Observable<Candidature> {
    return this.http.post<Candidature>(`${this.api}`, data);
  }

  getMesCandidatures(): Observable<Candidature[]> {
    return this.http.get<Candidature[]>(`${this.api}/me`);
  }

  getAllCandidatures(): Observable<Candidature[]>{
    return this.http.get<Candidature[]>(this.api);
  }

  getCandidatureById(id: number): Observable<Candidature> {
    return this.http.get<Candidature>(`${this.api}/${id}`);
  }

  validerCandidature(id: number): Observable<Candidature> {
    return this.http.put<Candidature>(`${this.api}/valider/${id}`, {});
  }

  refuserCandidature(id: number, commentaire: string): Observable<Candidature> {
    const params = new HttpParams().set('commentaire', commentaire);
    return this.http.put<Candidature>(`${this.api}/refuser/${id}`, {}, { params });
  }

}
