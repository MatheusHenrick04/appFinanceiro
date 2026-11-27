import { Component, Inject, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})

export class Login {
  private router = Inject(Router);

  'email': string = '';
  'password': string = '';
  'mensagem': string = '';

  fazerLogin(): void {

    if (!this.email.trim() || !this.password.trim()) {
      this.mensagem = 'Email ou senha invalido!!!!.';
      return;
    }

    if (this.email.trim().toLowerCase() === 'matheus@email.com' && this.password.trim() === '1234') {
      this.router.navigate(['/home'])
    } else {
      this.mensagem = 'Email ou senha invalida';
    }
  }
}
