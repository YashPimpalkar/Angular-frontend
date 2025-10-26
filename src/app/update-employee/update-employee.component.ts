import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../employee.service';
import { Employee } from '../employee';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-update-employee',
  imports: [FormsModule],
  templateUrl: './update-employee.component.html',
  styleUrl: './update-employee.component.css'
})
export class UpdateEmployeeComponent {
  id!: number;
  employee: Employee = new Employee();
  constructor(private employeeService: EmployeeService, private route: ActivatedRoute ,private router: Router) { }



  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.employeeService.getEmployeeById(this.id).subscribe(data => {
      this.employee = data;
    }, error => console.log(error));
  }

 

   gotoEmployeeList(): void {
    this.router.navigate(['/employees']);
  }
  onSubmit(): void {
    this.employeeService.updateEmployee(this.id, this.employee).subscribe(data => {
      console.log('Employee updated successfully');
      this.gotoEmployeeList();
    }, error => console.log(error));
  }
}
