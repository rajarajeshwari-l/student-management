import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  students: any[] =
    JSON.parse(localStorage.getItem('students') || '[]');

  editingIndex = -1;

  addStudent(student: any) {

    if (this.editingIndex === -1) {

      this.students.push(student);

    } else {

      this.students[this.editingIndex] = student;

      this.editingIndex = -1;
    }

    localStorage.setItem(
      'students',
      JSON.stringify(this.students)
    );
  }

  getStudents() {
    return this.students;
  }

  deleteStudent(index: number) {

    this.students.splice(index, 1);

    localStorage.setItem(
      'students',
      JSON.stringify(this.students)
    );
  }

  editStudent(index: number) {

    this.editingIndex = index;

    return this.students[index];
  }
}