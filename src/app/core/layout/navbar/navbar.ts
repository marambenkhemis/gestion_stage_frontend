import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { Role, UserResponse } from '../../models/user';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {

  private authService = inject(AuthService);
  private router = inject(Router);
  showMenu = false;
  showUserMenu = false;
  user = signal<UserResponse | null>(null);
  toast= toast;

  ngOnInit() {
    if (this.isAuthenticated()) {
      this.loadUser();
    }
  }

  async loadUser() {
    
    try {
      const userData = await this.authService.getCurrentUser();
      this.user.set(userData);
    } catch (error) {
      this.toast.error('Failed to load user');
    }
  }

  toggleMenu() {
    this.showMenu = !this.showMenu;
  }

  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
  }

  getUserInitials(): string {
    const u = this.user();
    if (u) {
      return `${u.prenom?.charAt(0) || ''}${u.nom?.charAt(0) || ''}`.toUpperCase();
    }
    return '??';
  }

  isAuthenticated(){
    return this.authService.isAuthenticated();
  }

  isAdmin(){
    return this.authService.getRole() === Role.ADMIN;
  }

  isStagiaire(){
    return this.authService.getRole() === Role.STAGIAIRE;
  }

  async login(){
    await this.router.navigate(['/login']);
  }

  async register(){
    await this.router.navigate(['/register']);
  }

  async logout(){
    this.authService.logout();
    this.showUserMenu = false;
    await this.router.navigate(['/home']);
  }

}
