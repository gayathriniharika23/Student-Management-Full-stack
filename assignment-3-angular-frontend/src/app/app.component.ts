import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Student } from './student.model';
import { StudentService } from './student.service';

@Component({
  selector: 'app-root', standalone: true, imports: [CommonModule, FormsModule],
  template: `
  <main class="container">
    <header><div><p class="eyebrow">FULL-STACK APPLICATION</p><h1>Student Management</h1>
      <p class="muted">Angular + Spring Boot + PostgreSQL</p></div><div class="count"><strong>{{ students.length }}</strong><span>Total students</span></div></header>
    <section class="panel">
      <h2>{{ editingId === null ? 'Add a student' : 'Edit student' }}</h2>
      <form #f="ngForm" (ngSubmit)="save(f)" novalidate>
        <div class="grid">
          <label>Full name<input name="fullName" [(ngModel)]="form.fullName" required minlength="2" #n="ngModel">
            <small class="error" *ngIf="n.invalid && n.touched">Enter at least 2 characters.</small></label>
          <label>Email<input name="email" type="email" [(ngModel)]="form.email" required email #e="ngModel">
            <small class="error" *ngIf="e.invalid && e.touched">Enter a valid email.</small></label>
          <label>Course<input name="course" [(ngModel)]="form.course" required #c="ngModel"></label>
          <label>Age<input name="age" type="number" [(ngModel)]="form.age" required min="16" max="100" #a="ngModel"></label>
        </div>
        <div class="actions"><button type="submit" [disabled]="loading">{{ editingId === null ? 'Add student' : 'Save changes' }}</button>
          <button type="button" class="secondary" *ngIf="editingId !== null" (click)="reset(f)">Cancel</button></div>
      </form>
      <p class="success" *ngIf="message">{{ message }}</p><p class="error" *ngIf="error">{{ error }}</p>
    </section>
    <section class="panel">
      <div class="list-heading"><h2>Students</h2><input class="search" placeholder="Search name, email or course..." [(ngModel)]="term"></div>
      <p *ngIf="loading" class="muted">Loading students...</p>
      <div class="table-wrap" *ngIf="!loading && filteredStudents.length; else empty">
        <table><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Age</th><th>Actions</th></tr></thead>
          <tbody><tr *ngFor="let s of filteredStudents"><td>{{s.id}}</td><td>{{s.fullName}}</td><td>{{s.email}}</td><td>{{s.course}}</td><td>{{s.age}}</td>
          <td><button class="small secondary" (click)="edit(s)">Edit</button><button class="small danger" (click)="remove(s)">Delete</button></td></tr></tbody>
        </table>
      </div>
      <ng-template #empty><p class="empty" *ngIf="!loading">No matching students found.</p></ng-template>
    </section>
    <footer>Assignment 3 · Data is stored by the Spring Boot API in PostgreSQL.</footer>
  </main>`
})
export class AppComponent implements OnInit {
  students: Student[] = [];
  term = ''; loading = false; message = ''; error = '';
  editingId: number | null = null;
  form = { fullName: '', email: '', course: '', age: 18 };
  constructor(private service: StudentService) {}
  ngOnInit(): void { this.load(); }
  get filteredStudents(): Student[] {
    const q = this.term.toLowerCase().trim();
    return this.students.filter(s => [s.fullName, s.email, s.course].some(v => v.toLowerCase().includes(q)));
  }
  load(): void {
    this.loading = true;
    this.service.getAll().subscribe({
      next: data => { this.students = data; this.loading = false; },
      error: err => { this.error = this.errorText(err); this.loading = false; }
    });
  }
  save(f: NgForm): void {
    this.message = ''; this.error = '';
    if (f.invalid || this.form.age < 16 || this.form.age > 100) { this.error = 'Please enter valid student details.'; return; }
    this.loading = true;
    const request = this.editingId === null
      ? this.service.create(this.form)
      : this.service.update({ id: this.editingId, ...this.form });
    request.subscribe({
      next: () => { this.message = this.editingId === null ? 'Student created.' : 'Student updated.'; this.reset(f); this.load(); },
      error: err => { this.error = this.errorText(err); this.loading = false; }
    });
  }
  edit(s: Student): void {
    this.editingId = s.id; this.form = { fullName: s.fullName, email: s.email, course: s.course, age: s.age };
    this.message = ''; this.error = '';
  }
  remove(s: Student): void {
    if (!confirm(`Delete ${s.fullName}?`)) return;
    this.service.delete(s.id).subscribe({
      next: () => { this.message = 'Student deleted.'; this.load(); },
      error: err => this.error = this.errorText(err)
    });
  }
  reset(f?: NgForm): void { this.editingId = null; this.form = { fullName: '', email: '', course: '', age: 18 }; f?.resetForm(this.form); }
  private errorText(err: any): string {
    return err?.error?.error || err?.error?.message || 'Could not contact the server. Check that Spring Boot and PostgreSQL are running.';
  }
}
