import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  error = '';

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    public translation: TranslationService
  ) {}

  get isUk(): boolean {
    return this.translation.language() === 'uk';
  }

  submit(): void {
    if (this.form.invalid) return;

    const success = this.authService.register(
      this.form.value.name || '',
      this.form.value.email || '',
      this.form.value.password || ''
    );

    if (success) {
      this.router.navigate(['/home']);
    } else {
      this.error = this.isUk ? 'Не вдалося зареєструватися' : 'Registration failed';
    }
  }
}