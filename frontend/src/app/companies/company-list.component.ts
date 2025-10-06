import { Component, OnInit } from '@angular/core';
import { CompanyService } from './company.service';

@Component({
  selector: 'app-company-list',
  template: `
    <h3 style="text-align:left; color:#4A90E2; margin-bottom:20px;">Companies</h3>

    <div style="text-align:left; margin-bottom:10px;">
      <button pButton 
              label="New Company" 
              class="p-button-rounded p-button-success p-button-lg"
              (click)="showNew()">
      </button>
    </div>

    <p-table 
      [value]="companies" 
      [paginator]="true" 
      [rows]="10" 
      [responsiveLayout]="'scroll'" 
      [autoLayout]="true"
      styleClass="p-datatable-gridlines p-datatable-striped p-datatable-hoverable"
    >
      <ng-template pTemplate="header">
        <tr style="background-color:#4A90E2; color:white;">
          <th style="text-align:center">Company Id</th>
          <th style="text-align:center">Name</th>
          <th style="text-align:center">Address</th>
          <th style="text-align:center">Actions</th>
        </tr>
      </ng-template>

      <ng-template pTemplate="body" let-c>
        <tr style="transition: all 0.3s ease;" 
            [ngClass]="{'p-highlight': hoveredRow === c}" 
            (mouseenter)="hoveredRow = c" 
            (mouseleave)="hoveredRow = null">
          <td style="text-align:center">{{ c.id }}</td>
          <td style="text-align:center">{{ c.name }}</td>
          <td style="text-align:center">{{ c.address }}</td>
          <td style="text-align:center">
            <button pButton 
                    icon="pi pi-pencil" 
                    class="p-button-rounded p-button-text p-button-info p-mr-2" 
                    (click)="edit(c)">
            </button>
            <button pButton 
                    icon="pi pi-trash" 
                    class="p-button-rounded p-button-text p-button-danger" 
                    (click)="delete(c.id)">
            </button>
          </td>
        </tr>
      </ng-template>

      <ng-template pTemplate="emptymessage">
        <tr>
          <td colspan="4" style="text-align:center; color:#999;">No companies found.</td>
        </tr>
      </ng-template>
    </p-table>

    <app-company-form 
      [(visible)]="showForm" 
      [company]="selected" 
      (saved)="reload()">
    </app-company-form>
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
export class CompanyListComponent implements OnInit {
  companies: any[] = [];
  showForm = false;
  selected: any = null;
  hoveredRow: any = null;

  constructor(private cs: CompanyService) {}

  ngOnInit() {
    this.reload();
  }

  reload() {
    this.cs.list().subscribe(r => this.companies = r);
  }

  showNew() {
    this.selected = null;
    this.showForm = true;
  }

  edit(c: any) {
    this.selected = { ...c };
    this.showForm = true;
  }

  delete(id: number) {
    this.cs.delete(id).subscribe(() => this.reload());
  }
}
