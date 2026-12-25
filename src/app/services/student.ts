import { Injectable, signal } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private studentData = signal<Student[]>([]);

  students = this.studentData.asReadonly();

  private nextId = 1;

  addStudent(student: Omit<Student, 'id'>): void {
    const newStudent: Student = {
      ...student,
      id: this.nextId++
    };

    this.studentData.update(students => [...students, newStudent]);
  }

  updateStudent(updatedStudent: Student): void {
    this.studentData.update(students =>
      students.map(student =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );
  }

  deleteStudent(id: number): void {
    this.studentData.update(students =>
      students.filter(student => student.id !== id)
    );
  }
}
