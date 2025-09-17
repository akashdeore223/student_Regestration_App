import { Component } from '@angular/core';

interface Student {
  name: string;
  age: number;
  email: string;
  course: string;
  grade: number;
}
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'student_regestrationapp';
   student: Student = { name: '', age: 0, email: '', course: '' ,grade: 0};
  students: Student[] = [];
  addStudent() {
    if (this.student.name && this.student.age && this.student.email && this.student.course && this.student.grade) {
      this.students.push({ ...this.student });
      this.resetForm();
    }
}
getGradeCss(grade: number): string {
    if (grade >= 0 && grade <= 39) {
      return "bg-red";
    }
    if (grade >= 40 && grade <= 60) {
      return "bg-yellow";
    }
    if (grade >= 61 && grade <= 80) {
      return "bg-blue";
    }
    if (grade >= 81 && grade <= 100) {
      return "bg-green";
    }
    return ""; // fallback if out of range
  }

deleteStudent(index: number) {
    this.students.splice(index, 1);
  }
 resetForm() {
    this.student = { name: '', age: 0, email: '', course: '' ,grade:0 };
  }


}

