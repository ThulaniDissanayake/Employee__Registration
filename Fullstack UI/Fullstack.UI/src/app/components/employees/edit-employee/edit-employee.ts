import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeesService } from '../../../services/employees';
import { Employee } from '../../../models/employee.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-employee',
  imports: [FormsModule],
  templateUrl: './edit-employee.html',
  styleUrl: './edit-employee.css'
})
export class EditEmployee  implements OnInit{

  employeeDetails: Employee ={
     id: '',
    name: '',
    email: '',
    phone: 0,
    salary: 0,
    department: ''
  }

  constructor(private route : ActivatedRoute , private employeeService: EmployeesService , private router:Router) {};

  ngOnInit(): void {

    this.route.paramMap.subscribe({
        next: (params) => {
            const id = params.get('id');
            if (id) {
                this.employeeService.getEmployee(id).subscribe({

                  next:(response) => {
                      this.employeeDetails=response;
                  }

                })
            }
        }
    })
    
  }

  updateEmployee(){
    this.employeeService.updateEmployee(this.employeeDetails.id, this.employeeDetails).subscribe({

      next: (response) => {
        this.router.navigate(['/employees']);
      },
      error: (error) => {
        console.error('Error updating employee', error);
      }
    });
  }



deleteEmployee(id: string){
  this.employeeService.deleteEmployee(id).subscribe({
    next: (response) => {
      this.router.navigate(['/employees']);
    },
    error: (error) => {
      console.error('Error deleting employee', error);
    }
  });
}

}
