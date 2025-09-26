import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from './task.model';
import { TaskService } from './task.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private svc = inject(TaskService);

  private readonly _tasks = signal<Task[] | null>(null);
  readonly tasks = computed(() => this._tasks());

  // form inputs
  newTitle = '';
  newDescription = '';
  newDueDate = '';
  newStatus = 'todo';

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.svc.list().subscribe({
      next: data => this._tasks.set(data),
      error: err => { console.error(err); this._tasks.set([]); }
    });
  }

  trackById(i: number, t: Task) { return t.id; }

  onCreate(): void {
    if (!this.newTitle.trim()) return;

    const body = {
      title: this.newTitle.trim(),
      description: this.newDescription.trim(),
      dueDate: this.newDueDate || new Date().toISOString().slice(0, 10),
      status: this.newStatus
    };

    this.svc.create(body).subscribe({
      next: _ => {
        this.newTitle = '';
        this.newDescription = '';
        this.newDueDate = '';
        this.newStatus = 'todo';
        this.load();
      },
      error: err => console.error(err)
    });
  }

  onDelete(t: Task): void {
    if (!confirm(`Excluir a task #${t.id} "${t.title}"?`)) return;
    this.svc.delete(t.id).subscribe({
      next: _ => this.load(),
      error: err => console.error(err)
    });
  }

   onUpdateStatus(t: Task, newStatus: string): void {
        if (t.status === newStatus) return;
        this.svc.updateStatus(t.id, newStatus).subscribe({
            next: _ => this.load(),
            error: err => console.error(err)
        });
    }

  statuses(): string[] {
    return ['todo', 'in_progress', 'done'];
  }
}