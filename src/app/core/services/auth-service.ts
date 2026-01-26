import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/login-request';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { UserResponse } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private api = `${environment.apiUrl}/auth`;
  private http: HttpClient = inject(HttpClient);
  private TOKEN_KEY = 'token';
  private ROLE_KEY = 'role';
  private loading = new BehaviorSubject<boolean>(false);
  loading$ = this.loading.asObservable();

  setLoading(value: boolean) {
    this.loading.next(value);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  setToken(token: string) {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getRole(): string | null {
    return localStorage.getItem(this.ROLE_KEY);
  }

  setRole(role: string) {
    localStorage.setItem(this.ROLE_KEY, role);
  }

  clearToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.ROLE_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  login(data: LoginRequest): Promise<AuthResponse> {
    return firstValueFrom(this.http.post<AuthResponse>(`${this.api}/login`, data));
  }

  register(data: RegisterRequest): Promise<AuthResponse> {
    return firstValueFrom(this.http.post<AuthResponse>(`${this.api}/register`, data));
  }

  getCurrentUser(): Promise<UserResponse> {
    return firstValueFrom(this.http.get<UserResponse>(`${this.api}/me`));
  }

  logout(): void {
    this.clearToken();
  }
}
