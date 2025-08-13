import { Component, OnInit } from '@angular/core';
import { Employee } from '../../../models/employee.model';
import { FormsModule } from '@angular/forms';
import { EmployeesService } from '../../../services/employees';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-employee',
  standalone: true,  // important!
  imports: [FormsModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployee implements OnInit {

  addEmployeeRequest : Employee ={
    id: '',
    name: '',
    email: '',
    phone: 0,
    salary: 0,
    department: ''
  };

  constructor(private employeeService: EmployeesService, private router:Router) { }

  ngOnInit(): void {
  }

  addEmployee() {
    this.employeeService.addEmployee(this.addEmployeeRequest)
    .subscribe({
      next:(employee) => {
        this.router.navigate(['/employees']);
      },
      error: (error) => {
        console.error('Error adding employee:', error);
      }
    });
  }

}
