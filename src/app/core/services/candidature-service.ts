import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { Candidature, CandidatureRequest } from '../models/candidature';

@Injectable({
  providedIn: 'root',
})
export class CandidatureService {
  private api = `${environment.apiUrl}/candidatures`;
  private http = inject(HttpClient);
  private loading = new BehaviorSubject<boolean>(false);
  loading$ = this.loading.asObservable();

  setLoading(value: boolean) {
    this.loading.next(value);
  }

  createCandidature(data: CandidatureRequest): Promise<Candidature> {
    return firstValueFrom(this.http.post<Candidature>(this.api, data));
  }

  getMesCandidatures(): Promise<Candidature[]> {
    return firstValueFrom(this.http.get<Candidature[]>(`${this.api}/me`));
  }

  getAllCandidatures(): Promise<Candidature[]> {
    return firstValueFrom(this.http.get<Candidature[]>(this.api));
  }

  getCandidatureById(id: number): Promise<Candidature> {
    return firstValueFrom(this.http.get<Candidature>(`${this.api}/${id}`));
  }

  validerCandidature(id: number): Promise<Candidature> {
    return firstValueFrom(this.http.put<Candidature>(`${this.api}/valider/${id}`, {}));
  }

  refuserCandidature(id: number, commentaire: string): Promise<Candidature> {
    const params = new HttpParams().set('commentaire', commentaire);
    return firstValueFrom(this.http.put<Candidature>(`${this.api}/refuser/${id}`, {}, { params }));
  }
}
