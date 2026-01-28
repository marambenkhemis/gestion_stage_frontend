import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth-service';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { toast } from 'ngx-sonner';
import { Loading } from '../../../shared/loading/loading';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, Loading, AsyncPipe],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register implements OnInit {
  private  authService = inject(AuthService);
  private  router = inject(Router);
  private  fb = inject(FormBuilder);
  loading$ = this.authService.loading$;

  registerForm!: FormGroup;
  toast=toast;

  ngOnInit(): void {
    this.registerForm = this.fb.nonNullable.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      telephone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  async onSubmit() {
    this.authService.setLoading(true);

    const { password, confirmPassword } = this.registerForm.value;
    if (password !== confirmPassword) {
      this.toast.error('Les mots de passe ne correspondent pas.');
      return;
    }

    const { confirmPassword: _, ...data } = this.registerForm.value;

    try {
      await this.authService.register(data);
      await this.router.navigate(['/login']);
    } finally {
      this.authService.setLoading(false);
    }
  }

  get nom(){
    return this.registerForm.get('nom');
  }
  get prenom(){
    return this.registerForm.get('prenom');
  }
  get telephone(){
    return this.registerForm.get('telephone');
  }
  get email(){
    return this.registerForm.get('email');
  }
  get password(){
    return this.registerForm.get('password');
  }
  get confirmPassword(){
    return this.registerForm.get('confirmPassword');
  }
}
