import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth-service';
import { Router, RouterLink } from '@angular/router';
import { Role } from '../../../core/models/user';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login implements OnInit {
  private  authService = inject(AuthService);
  private  router = inject(Router);
  private  fb = inject(FormBuilder);
  
  loginForm!: FormGroup;
  errorMessage = '';

  ngOnInit(): void {
    this.loginForm = this.fb.nonNullable.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  async onSubmit() {
    try {
      const data = await this.authService.login(this.loginForm.value);

      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);

      if (data.role === Role.ADMIN) {
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.router.navigate(['/stagiaire/dashboard']);
      }
    } catch (err: any) {
      if (err.status === 401) {
        this.errorMessage = 'Email ou mot de passe incorrects';
      } else {
        this.errorMessage = 'Erreur serveur, veuillez réessayer plus tard.';
      }
    }
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }
}
