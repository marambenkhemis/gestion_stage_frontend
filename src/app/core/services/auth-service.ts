import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/login-request';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private  api = `${environment.apiUrl}/auth`;
  private  http: HttpClient = inject(HttpClient);

  async login(data: LoginRequest): Promise<AuthResponse> {
    return await firstValueFrom(this.http.post<AuthResponse>(`${this.api}/login`, data));
  }

  async register(data: RegisterRequest): Promise<AuthResponse> {
    return await firstValueFrom(this.http.post<AuthResponse>(`${this.api}/register`, data));
  }

  async getCurrentUser(): Promise<any> {
    return await firstValueFrom(this.http.get(`${this.api}/me`));
  }
}
