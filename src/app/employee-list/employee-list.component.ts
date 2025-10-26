import { Component } from '@angular/core';
import { Employee } from '../employee';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent {
  employees: Employee[] = [];

  constructor(private employeeService: EmployeeService , private router: Router) { }
  
  private getEmployees() {
  this.employeeService.getEmployeeList().subscribe((data: Employee[]) => {
      this.employees = data;
      console.log('Employees fetched:', this.employees);
    });
  }

   editEmployee(id: number) {
    // Navigate to the update employee page with the selected employee's ID
    this.router.navigate(['/update-employee', id]);
  }

  deleteEmployee(id: number) {
    // Implement delete functionality here
    this.employeeService.deleteEmployee(id).subscribe(() => {
      console.log('Employee deleted successfully');
      this.getEmployees(); // Refresh the employee list
    }, error => console.log(error));
  }


  viewEmployee(id: number) {
    // Navigate to the view employee page with the selected employee's ID
    this.router.navigate(['/view-employee', id]);
  }

  ngOnInit() {
   this.getEmployees();
  }}
