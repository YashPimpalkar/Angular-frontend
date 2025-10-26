import { Component} from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-employee',
  imports: [FormsModule],
  templateUrl: './create-employee.component.html',
  styleUrl: './create-employee.component.css'
})
export class CreateEmployeeComponent {
  employee: Employee = new Employee();

  constructor(
    private employeeService: EmployeeService,
    private router: Router
  ) {}

  saveEmployee(): void {
    this.employeeService.createEmployee(this.employee).subscribe({
      next: (data) => {
        console.log('Employee created:', data); // redirect to employee list
      },
      error: (err) => console.error(err)
    });
  }

  gotoEmployeeList(): void {
    this.router.navigate(['/employees']);
  }

  onSubmit(): void {
    console.log('Form submitted:', this.employee);
    this.saveEmployee();
    this.gotoEmployeeList();
  }
}
