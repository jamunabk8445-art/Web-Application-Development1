import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Employee { id:number; first_name:string; last_name?:string; email:string; company?:number; department?:number; }

@Injectable({ providedIn: 'root' })
export class EmployeeStoreService {
  private data = new BehaviorSubject<Employee[]>([
    { id:1, first_name:'Alice', last_name:'Smith', email:'alice@example.com', company:1, department:1 },
    { id:2, first_name:'Bob', last_name:'Jones', email:'bob@example.com', company:2, department:2 }
  ]);
  list$ = this.data.asObservable();
  list(){ return this.data.value.slice(); }
  add(e:Employee){ const arr=this.data.value.slice(); e.id=(arr.length?Math.max(...arr.map(x=>x.id))+1:1); arr.push(e); this.data.next(arr); }
  update(id:number, payload:Partial<Employee>){ const arr=this.data.value.map(x=> x.id===id?({...x,...payload}):x); this.data.next(arr); }
  delete(id:number){ const arr=this.data.value.filter(x=> x.id!==id); this.data.next(arr); }
}
