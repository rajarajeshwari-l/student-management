import { Component } from '@angular/core';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  constructor(public studentService: StudentService) {}

  getTotalStudents() {
    return this.studentService.getStudents().length;
  }

  getTotalDepartments() {

    const departments =
      this.studentService
        .getStudents()
        .map((student: any) => student.department);

    return new Set(departments).size;
  }

}