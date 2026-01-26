import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth-service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Role } from '../../core/models/user';
import { Candidature } from '../../core/models/candidature';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  private readonly authService = inject(AuthService);
  showMenu = false;

  toggleMenu() {
    this.showMenu = !this.showMenu;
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

  logout(){
    this.authService.logout();
  }

}
