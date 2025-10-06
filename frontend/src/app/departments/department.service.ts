import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  base = `${environment.apiUrl}/departments/`;
  constructor(private http: HttpClient) {}
  list(): Observable<any[]>{ return this.http.get<any[]>(this.base); }
  create(payload:any){ return this.http.post(this.base, payload); }
  update(id:number, payload:any){ return this.http.put(this.base + id + '/', payload); }
  delete(id:number){ return this.http.delete(this.base + id + '/'); }
}
