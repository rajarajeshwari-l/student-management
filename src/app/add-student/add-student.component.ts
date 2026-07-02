import { Component, OnInit } from '@angular/core';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent implements OnInit {

  studentId = '';
  name = '';
  email = '';
  department = '';
  year = '';

  constructor(public studentService: StudentService) {}

  ngOnInit() {

    const data =
      JSON.parse(localStorage.getItem('editingStudent') || 'null');

    if (data) {

      this.studentId = data.id;
      this.name = data.name;
      this.email = data.email;
      this.department = data.department;
      this.year = data.year;

      localStorage.removeItem('editingStudent');
    }
  }

  addStudent() {

    if (
      this.studentId === '' ||
      this.name === '' ||
      this.email === '' ||
      this.department === '' ||
      this.year === ''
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

    alert('Saved Successfully!');

    this.studentId = '';
    this.name = '';
    this.email = '';
    this.department = '';
    this.year = '';
  }
}