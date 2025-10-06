import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DepartmentService } from './department.service';

@Component({
  selector: 'app-department-form',
  template: `
    <p-dialog header="Department" [(visible)]="visible">
      <form [formGroup]="form" (ngSubmit)="save()">
        <input pInputText formControlName="name" placeholder="Name"/><br/><br/>
        <input pInputText formControlName="company" placeholder="Company ID"/><br/><br/>
        <button pButton type="submit" label="Save"></button>
      </form>
    </p-dialog>
  `
})
export class DepartmentFormComponent {
  @Input() department:any=null;
  @Input() visible=false;
  @Output() visibleChange=new EventEmitter<boolean>();
  @Output() saved=new EventEmitter<void>();
  form:FormGroup;
  constructor(private fb:FormBuilder, private ds:DepartmentService){ this.form=this.fb.group({ name:'', company:'' }); }
  ngOnChanges(){ if(this.department) this.form.patchValue(this.department); else this.form.reset(); }
  save(){ const val=this.form.value; if(this.department){ this.ds.update(this.department.id,val).subscribe(()=> this.saved.emit()); } else { this.ds.create(val).subscribe(()=> this.saved.emit()); } this.visibleChange.emit(false); }
}
