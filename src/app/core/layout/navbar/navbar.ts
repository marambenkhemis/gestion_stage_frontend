import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { Role } from '../../models/user';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  private authService = inject(AuthService);
  private router = inject(Router);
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

  async login(){
    await this.router.navigate(['/login']);
  }

  async register(){
    await this.router.navigate(['/register']);
  }

  async logout(){
    this.authService.logout();
    await this.router.navigate(['/home']);
  }

}
