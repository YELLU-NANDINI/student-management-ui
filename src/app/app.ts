import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Student } from './models/student';
import { StudentService } from './services/student';

import { StudentForm } from './components/student-form/student-form';
import { StudentList } from './components/student-list/student-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, StudentForm, StudentList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  studentService = inject(StudentService);

  searchText = signal('');

  selectedStudent: Student | null = null;

  message = '';

  filteredStudents = computed(() => {

    const search = this.searchText().toLowerCase().trim();

    return this.studentService.students().filter(student =>
      student.fullName.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );

  });

  saveStudent(student: Student): void {

    const duplicateEmail = this.studentService.students().some(
      existing =>
        existing.email.toLowerCase() === student.email.toLowerCase() &&
        existing.id !== student.id
    );

    if (duplicateEmail) {
      this.message = 'This email is already registered.';
      return;
    }

    if (student.id === 0) {

      const { id, ...newStudent } = student;

      this.studentService.addStudent(newStudent);

      this.message = 'Student added successfully!';

    } else {

      this.studentService.updateStudent(student);

      this.message = 'Student updated successfully!';

    }

    this.selectedStudent = null;

  }

  editStudent(student: Student): void {

    this.selectedStudent = { ...student };

    this.message = '';

  }

 deleteStudent(id: number): void {

  const confirmed = confirm(
    'Are you sure you want to delete this student?'
  );

  if (confirmed) {

    this.studentService.deleteStudent(id);

    if (this.selectedStudent?.id === id) {
      this.selectedStudent = null;
    }

    this.message = 'Student deleted successfully!';

    alert('Student deleted successfully!');
  }
}

}