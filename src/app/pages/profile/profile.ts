import { Component, inject, OnInit, signal } from '@angular/core';
import { Role, UserResponse } from '../../core/models/user';
import { UserService } from '../../core/services/user-service';
import { toast } from 'ngx-sonner';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Loading } from '../../shared/loading/loading';
import { AuthService } from '../../core/services/auth-service';

@Component({
  selector: 'app-profile',
  imports: [AsyncPipe, Loading, DatePipe],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {

  userService = inject(UserService);
  authService = inject(AuthService);
  user = signal<UserResponse | null>(null);
  loading$ = this.userService.loading$;
  toast = toast;

  isAdmin() {
    return this.authService.getRole() === Role.ADMIN;
  }

  isStagiaire() {
    return this.authService.getRole() === Role.STAGIAIRE;
  }

  async ngOnInit() {
    await this.loadProfile();
  }

  async loadProfile() {
    this.userService.setLoading(true);
    try {
      const data = await this.userService.getProfile();
      this.user.set(data);
    }
    catch (err: any) {
      this.toast.error('Erreur lors du chargement du profil');
    }
    finally {
      this.userService.setLoading(false);
    }
  }



}
