import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { User, UserResponse } from '../models/user';
import { BehaviorSubject, firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private api = `${environment.apiUrl}/users`;
  private http = inject(HttpClient);
  private loading = new BehaviorSubject<boolean>(false);
  loading$ = this.loading.asObservable();

  setLoading(value: boolean) {
    this.loading.next(value);
  }

  getProfile(): Promise<UserResponse> {
    return firstValueFrom(this.http.get<UserResponse>(`${this.api}/profile`));
  }

}
