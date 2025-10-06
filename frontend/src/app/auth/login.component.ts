import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <div style="max-width:420px;margin:60px auto;padding:24px;border:1px solid #eee;border-radius:6px;">
      <h3>Login</h3>
      <form [formGroup]="form" (ngSubmit)="login()">
        <input pInputText formControlName="username" placeholder="Username" /><br/><br/>
        <input pInputText type="password" formControlName="password" placeholder="Password" /><br/><br/>
        <button pButton type="submit" label="Login"></button>
      </form>
    </div>
  `
})
export class LoginComponent {
  form: FormGroup;
  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router){
    this.form = this.fb.group({ username: '', password: '' });
  }
 login() {
  const v = this.form.value;
  this.auth.login({ username: v.username, password: v.password }).subscribe({
    next: (res: any) => {
      this.auth.saveToken(res.access);
      this.router.navigate(['/dashboard']);
    },
    error: () => alert('Invalid credentials')
  });
}
}
