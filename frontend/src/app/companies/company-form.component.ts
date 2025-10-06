import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { CompanyService } from './company.service';

@Component({
  selector: 'app-company-form',
  template: `
    <p-dialog header="Company" [(visible)]="visible">
      <form [formGroup]="form" (ngSubmit)="save()">
        <input pInputText formControlName="name" placeholder="Name"/><br/><br/>
        <input pInputText formControlName="address" placeholder="Address"/><br/><br/>
        <button pButton type="submit" label="Save"></button>
      </form>
    </p-dialog>
  `
})
export class CompanyFormComponent {
  @Input() company:any=null;
  @Input() visible=false;
  @Output() visibleChange=new EventEmitter<boolean>();
  @Output() saved=new EventEmitter<void>();
  form:FormGroup;
  constructor(private fb:FormBuilder, private cs:CompanyService){ this.form=this.fb.group({ name:'', address:'' }); }
  ngOnChanges(){ if(this.company) this.form.patchValue(this.company); else this.form.reset(); }
  save(){ const val=this.form.value; if(this.company){ this.cs.update(this.company.id,val).subscribe(()=> this.saved.emit()); } else { this.cs.create(val).subscribe(()=> this.saved.emit()); } this.visibleChange.emit(false); }
}
