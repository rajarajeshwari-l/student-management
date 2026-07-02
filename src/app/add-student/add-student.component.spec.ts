import { Component } from '@angular/core';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent {

  studentId = '';
  name = '';
  email = '';
  department = '';
  year = '';

  constructor(private studentService: StudentService) {}

  addStudent() {

    if (
      !this.studentId ||
      !this.name ||
      !this.email ||
      !this.department ||
      !this.year
    ) {
      alert('Please fill all fields!');
      return;
    }

    const student = {
      id: this.studentId,
      name: this.name,
      email: this.email,
      department: this.department,
      year: this.year
    };

    this.studentService.addStudent(student);

    alert('Student Added Successfully!');

    this.studentId = '';
    this.name = '';
    this.email = '';
    this.department = '';
    this.year = '';
  }
}