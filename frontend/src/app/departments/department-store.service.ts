import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Department { id:number; name:string; companyId:number; }

@Injectable({ providedIn: 'root' })
export class DepartmentStoreService {
  private data = new BehaviorSubject<Department[]>([
    { id: 1, name: 'Sales', companyId: 1 },
    { id: 2, name: 'Engineering', companyId: 2 }
  ]);
  list$ = this.data.asObservable();

  list(){ return this.data.value.slice(); }
  add(d: Department){ const arr = this.data.value.slice(); d.id = (arr.length?Math.max(...arr.map(x=>x.id))+1:1); arr.push(d); this.data.next(arr); }
  update(id:number, payload:Partial<Department>){ const arr = this.data.value.map(x=> x.id===id?({...x,...payload}):x); this.data.next(arr); }
  delete(id:number){ const arr = this.data.value.filter(x=> x.id!==id); this.data.next(arr); }
}
