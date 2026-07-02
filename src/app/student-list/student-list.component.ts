import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent {

  searchText = '';

  constructor(
    public studentService: StudentService,
    private router: Router
  ) {}

  getFilteredStudents() {

    return this.studentService.getStudents().filter(student =>
      student.name.toLowerCase()
      .includes(this.searchText.toLowerCase())
    );
  }

  edit(index: number) {

    const student =
      this.studentService.editStudent(index);

    localStorage.setItem(
      'editingStudent',
      JSON.stringify(student)
    );

    this.router.navigate(['/add-student']);
  }
}