import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from './task.model';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);
  private baseUrl = 'https://localhost:7023/Task';

  list(): Observable<Task[]> {
    var result = this.http.get<Task[]>(this.baseUrl);
    console.log(result);
    return result;
     
  }

  create(task: Omit<Task, 'id'>): Observable<Task> {
    return this.http.post<Task>(this.baseUrl, task);
  }

  updateStatus(id: number, status: string): Observable<Task> {
    console.log('update')
    return this.http.patch<Task>(`${this.baseUrl}/${id}`, { 'status': status });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}