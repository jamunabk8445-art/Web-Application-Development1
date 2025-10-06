import { Component, OnInit } from '@angular/core';
import { EmployeeService } from './employee.service';

@Component({
  selector: 'app-employee-list',
  template: `
    <h3 style="text-align:left; color:#4A90E2; margin-bottom:20px;">Employees</h3>

    <div style="text-align:left; margin-bottom:10px;">
      <button pButton 
              label="New Employee" 
              class="p-button-rounded p-button-success p-button-lg"
              (click)="showNew()">
      </button>
    </div>

    <p-table 
      [value]="employees" 
      [paginator]="true" 
      [rows]="10" 
      [responsiveLayout]="'scroll'" 
      [autoLayout]="true"
      styleClass="p-datatable-gridlines p-datatable-striped p-datatable-hoverable"
    >
      <ng-template pTemplate="header">
        <tr style="background-color:#4A90E2; color:white;">
          <th style="text-align:center">First Name</th>
          <th style="text-align:center">Last Name</th>
          <th style="text-align:center">Email</th>
          <th style="text-align:center">Company Id</th>
          <th style="text-align:center">Department Id</th>
          <th style="text-align:center">Actions</th>
        </tr>
      </ng-template>

      <ng-template pTemplate="body" let-e>
        <tr style="transition: all 0.3s ease;" 
            [ngClass]="{'p-highlight': hoveredRow === e}" 
            (mouseenter)="hoveredRow = e" 
            (mouseleave)="hoveredRow = null">
          <td style="text-align:center">{{ e.first_name }}</td>
          <td style="text-align:center">{{ e.last_name }}</td>
          <td style="text-align:center">{{ e.email }}</td>
          <td style="text-align:center">{{ e.company }}</td>
          <td style="text-align:center">{{ e.department }}</td>
          <td style="text-align:center">
            <button pButton 
                    icon="pi pi-pencil" 
                    class="p-button-rounded p-button-text p-button-info p-mr-2" 
                    (click)="edit(e)">
            </button>
            <button pButton 
                    icon="pi pi-trash" 
                    class="p-button-rounded p-button-text p-button-danger" 
                    (click)="delete(e.id)">
            </button>
          </td>
        </tr>
      </ng-template>

      <ng-template pTemplate="emptymessage">
        <tr>
          <td colspan="6" style="text-align:center; color:#999;">No employees found.</td>
        </tr>
      </ng-template>
    </p-table>

    <app-employee-form 
      [(visible)]="showForm" 
      [employee]="selected" 
      (saved)="reload()">
    </app-employee-form>
  `,
  styles: [`
    /* Hover animation */
    .p-datatable-hoverable tr {
      cursor: pointer;
    }
    .p-datatable-hoverable tr:hover {
      background-color: #e6f2ff !important;
      transform: scale(1.02);
    }

    /* Buttons spacing */
    .p-mr-2 { margin-right: 0.5rem; }
  `]
})
export class EmployeeListComponent implements OnInit {
  employees: any[] = [];
  showForm = false;
  selected: any = null;
  hoveredRow: any = null;

  constructor(private es: EmployeeService) {}

  ngOnInit() {
    this.reload();
  }

  reload() {
    this.es.list().subscribe(r => this.employees = r);
  }

  showNew() {
    this.selected = null;
    this.showForm = true;
  }

  edit(e: any) {
    this.selected = { ...e };
    this.showForm = true;
  }

  delete(id: number) {
    this.es.delete(id).subscribe(() => this.reload());
  }
}
