import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);

  loginValue = '';
  passwordValue = '';
  errorMessage = '';

  onSubmit() {
    if (this.auth.login(this.loginValue, this.passwordValue)) {
      this.router.navigate(['/catalog']);
    } else {
      this.errorMessage = 'Неверный логин или пароль!';
    }
  }
}
