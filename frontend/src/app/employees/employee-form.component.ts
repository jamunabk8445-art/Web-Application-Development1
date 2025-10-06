import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { EmployeeService } from './employee.service';

@Component({
  selector: 'app-employee-form',
  template: `
    <p-dialog header="Employee" [(visible)]="visible">
      <form [formGroup]="form" (ngSubmit)="save()">
        <input pInputText formControlName="first_name" placeholder="First name"/><br/><br/>
        <input pInputText formControlName="last_name" placeholder="Last name"/><br/><br/>
        <input pInputText formControlName="email" placeholder="Email"/><br/><br/>
        <input pInputText formControlName="company" placeholder="Company ID"/><br/><br/>
        <input pInputText formControlName="department" placeholder="Department ID"/><br/><br/>
        <button pButton type="submit" label="Save"></button>
      </form>
    </p-dialog>
  `
})
export class EmployeeFormComponent {
  @Input() employee:any=null;
  @Input() visible=false;
  @Output() visibleChange=new EventEmitter<boolean>();
  @Output() saved=new EventEmitter<void>();
  form:FormGroup;
  constructor(private fb:FormBuilder, private es:EmployeeService){ this.form=this.fb.group({ first_name:'', last_name:'', email:'', company:'', department:'' }); }
  ngOnChanges(){ if(this.employee) this.form.patchValue(this.employee); else this.form.reset(); }
  save(){ const val=this.form.value; if(this.employee){ this.es.update(this.employee.id,val).subscribe(()=> this.saved.emit()); } else { this.es.create(val).subscribe(()=> this.saved.emit()); } this.visibleChange.emit(false); }
}
