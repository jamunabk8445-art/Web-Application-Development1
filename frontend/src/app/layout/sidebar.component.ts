import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-sidebar',
  template: `
    <div class="sidebar">
      <h3>Admin</h3>
      <button pButton class="nav-button" label="Companies" (click)="go('companies')"></button>
      <button pButton class="nav-button" label="Departments" (click)="go('departments')"></button>
      <button pButton class="nav-button" label="Employees" (click)="go('employees')"></button>
      <div style="margin-top:24px">
        <button pButton label="Logout" (click)="logout()"></button>
      </div>
    </div>
  `
})
export class SidebarComponent {
  constructor(private router: Router, public auth: AuthService) {}
  go(path: string) { this.router.navigate(['/dashboard', path]); }
  logout() { this.auth.logout(); this.router.navigate(['/login']); }
}
