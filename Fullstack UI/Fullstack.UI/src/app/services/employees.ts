import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Employee } from '../models/employee.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeesService {

  apiBaseUrl: string = environment.apiBaseUrl
  constructor (private http: HttpClient) {}

  getAllEmployees() : Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiBaseUrl + 'api/employees');
  }

  addEmployee(addEmployeeRequest: Employee): Observable<Employee> {
    addEmployeeRequest.id = '00000000-0000-0000-0000-000000000000'; // Placeholder ID, will be replaced by the server
    return this.http.post<Employee>(this.apiBaseUrl + 'api/employees', addEmployeeRequest);
  }

  getEmployee(id:string):  Observable<Employee> {
    return this.http.get<Employee>(this.apiBaseUrl + 'api/employees/'+ id);
  }

  updateEmployee(id: string, updateEmployeeRequest: Employee): Observable<Employee> {
    return this.http.put<Employee>(this.apiBaseUrl + 'api/employees/' + id, updateEmployeeRequest);
  }

  deleteEmployee(id: string): Observable<Employee> {
    return this.http.delete<Employee>(this.apiBaseUrl + 'api/employees/' + id);
  }

}
