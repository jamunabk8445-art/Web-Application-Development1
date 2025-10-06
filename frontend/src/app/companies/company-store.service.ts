import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Company { id:number; name:string; address?:string; }

@Injectable({ providedIn: 'root' })
export class CompanyStoreService {
  private data = new BehaviorSubject<Company[]>([
    { id: 1, name: 'Acme Corp', address: '123 Elm St' },
    { id: 2, name: 'Globex', address: '456 Oak Ave' }
  ]);
  list$ = this.data.asObservable();

  list(){ return this.data.value.slice(); }
  add(c: Company){ const arr = this.data.value.slice(); c.id = (arr.length?Math.max(...arr.map(x=>x.id))+1:1); arr.push(c); this.data.next(arr); }
  update(id:number, payload:Partial<Company>){ const arr = this.data.value.map(x=> x.id===id?({...x,...payload}):x); this.data.next(arr); }
  delete(id:number){ const arr = this.data.value.filter(x=> x.id!==id); this.data.next(arr); }
}
