import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="app-shell">
      <app-sidebar></app-sidebar>
      <div class="content">
        <div class="header"><h2>Admin Dashboard</h2></div>
        <div class="container">
          <router-outlet></router-outlet>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent {}
