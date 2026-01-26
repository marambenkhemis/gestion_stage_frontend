import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
import { Role, UserResponse } from '../../../core/models/user';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login implements OnInit {
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  loginForm!: FormGroup;
  currentUser: UserResponse | null = null;

  ngOnInit(): void {
    this.loginForm = this.fb.nonNullable.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  async onSubmit() {

    this.authService.setLoading(true);

    try {
      const res = await this.authService.login(this.loginForm.value);
      this.authService.setToken(res.token);
      this.authService.setRole(res.role);

      if (res.role === Role.ADMIN) {
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.router.navigate(['/stagiaire/dashboard']);
      }

    } finally {
      this.authService.setLoading(false);
    }
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }
}
