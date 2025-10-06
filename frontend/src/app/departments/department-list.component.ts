import { Component, OnInit } from '@angular/core';
import { DepartmentService } from './department.service';

@Component({
  selector: 'app-department-list',
  template: `
    <h3 style="text-align:left; color:#4A90E2; margin-bottom:20px;">Departments</h3>

    <div style="text-align:left; margin-bottom:10px;">
      <button pButton 
              label="New Department" 
              class="p-button-rounded p-button-success p-button-lg"
              (click)="showNew()">
      </button>
    </div>

    <p-table 
      [value]="departments" 
      [paginator]="true" 
      [rows]="10" 
      [responsiveLayout]="'scroll'" 
      [autoLayout]="true"
      styleClass="p-datatable-gridlines p-datatable-striped p-datatable-hoverable"
    >
      <ng-template pTemplate="header">
        <tr style="background-color:#4A90E2; color:white;">
          <th style="text-align:center">Department Id</th>
          <th style="text-align:center">Department Name</th>
          <th style="text-align:center">Company ID</th>
          <th style="text-align:center">Actions</th>
        </tr>
      </ng-template>

      <ng-template pTemplate="body" let-d>
        <tr style="transition: all 0.3s ease;" 
            [ngClass]="{'p-highlight': hoveredRow === d}" 
            (mouseenter)="hoveredRow = d" 
            (mouseleave)="hoveredRow = null">
          <td style="text-align:center">{{ d.id }}</td>
          <td style="text-align:center">{{ d.name }}</td>
          <td style="text-align:center">{{ d.company }}</td>
          <td style="text-align:center">
            <button pButton 
                    icon="pi pi-pencil" 
                    class="p-button-rounded p-button-text p-button-info p-mr-2" 
                    (click)="edit(d)">
            </button>
            <button pButton 
                    icon="pi pi-trash" 
                    class="p-button-rounded p-button-text p-button-danger" 
                    (click)="delete(d.id)">
            </button>
          </td>
        </tr>
      </ng-template>

      <ng-template pTemplate="emptymessage">
        <tr>
          <td colspan="4" style="text-align:center; color:#999;">No departments found.</td>
        </tr>
      </ng-template>
    </p-table>

    <app-department-form 
      [(visible)]="showForm" 
      [department]="selected" 
      (saved)="reload()">
    </app-department-form>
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
export class DepartmentListComponent implements OnInit {
  departments: any[] = [];
  showForm = false;
  selected: any = null;
  hoveredRow: any = null;

  constructor(private ds: DepartmentService) {}

  ngOnInit() {
    this.reload();
  }

  reload() {
    this.ds.list().subscribe(r => this.departments = r);
  }

  showNew() {
    this.selected = null;
    this.showForm = true;
  }

  edit(d: any) {
    this.selected = { ...d };
    this.showForm = true;
  }

  delete(id: number) {
    this.ds.delete(id).subscribe(() => this.reload());
  }
}
