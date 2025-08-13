import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';  // ✅ Import CommonModule
import { Employee } from '../../../models/employee.model';
import { EmployeesService } from '../../../services/employees';
import { RouterModule } from '@angular/router';




@Component({
  selector: 'app-employees-list',
  standalone: true, // ✅ Mark it as standalone if not part of a module
  imports: [CommonModule,RouterModule], // ✅ Include CommonModule so ngIf and ngFor work
  templateUrl: './employees-list.html',
  styleUrls: ['./employees-list.css'] // ✅ Corrected 'styleUrls' (plural)
})
export class EmployeesList implements OnInit {

  employees: Employee[] = [];

  constructor(private employeesService: EmployeesService) {}

  ngOnInit(): void {

    this.employeesService.getAllEmployees()
    .subscribe({
      next: (employees) => {
        this.employees = employees;
      },
      error: (response) => {
        console.log(response);
      }
    });

  }
}
