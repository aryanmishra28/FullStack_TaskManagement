import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../../models/task-item.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit {
  tasks: TaskItem[] = [];
  loading = true;
  error: string | null = null;
  searchTerm = '';
  statusFilter: 'all' | 'pending' | 'completed' = 'all';

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    this.loadTasks();
  }

  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter(task => task.isCompleted).length;
  }

  get pendingTasks(): number {
    return this.tasks.filter(task => !task.isCompleted).length;
  }

  get completionRate(): number {
    if (this.totalTasks === 0) {
      return 0;
    }

    return Math.round((this.completedTasks / this.totalTasks) * 100);
  }

  get filteredTasks(): TaskItem[] {
    const normalizedSearch = this.searchTerm.trim().toLowerCase();

    return this.tasks.filter(task => {
      const statusMatches =
        this.statusFilter === 'all' ||
        (this.statusFilter === 'completed' && task.isCompleted) ||
        (this.statusFilter === 'pending' && !task.isCompleted);

      const searchMatches =
        !normalizedSearch ||
        task.title.toLowerCase().includes(normalizedSearch) ||
        (task.description ?? '').toLowerCase().includes(normalizedSearch);

      return statusMatches && searchMatches;
    });
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.statusFilter = 'all';
  }

  loadTasks(): void {
    this.loading = true;
    this.error = null;
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load tasks. Make sure the API is running on http://localhost:5000';
        this.loading = false;
        console.error(err);
      }
    });
  }

  toggleCompleted(task: TaskItem): void {
    if (!task.id) return;

    const updatedTask: TaskItem = { ...task, isCompleted: !task.isCompleted };
    this.taskService.updateTask(task.id, updatedTask).subscribe({
      next: () => {
        task.isCompleted = !task.isCompleted;
      },
      error: (err) => {
        this.error = err.message || 'Failed to update task';
        console.error(err);
      }
    });
  }

  deleteTask(id: number | undefined): void {
    if (!id || !confirm('Are you sure you want to delete this task?')) return;

    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter(t => t.id !== id);
      },
      error: (err) => {
        this.error = err.message || 'Failed to delete task';
        console.error(err);
      }
    });
  }
}
