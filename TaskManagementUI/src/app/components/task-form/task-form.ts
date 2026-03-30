import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../../models/task-item.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskFormComponent implements OnInit {
  taskForm!: FormGroup;
  isEditMode = false;
  taskId: number | null = null;
  loading = false;
  error: string | null = null;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.taskId = +params['id'];
        this.isEditMode = true;
        this.loadTask();
      }
    });
  }

  initForm(): void {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(100)]],
      description: [''],
      isCompleted: [false]
    });
  }

  loadTask(): void {
    if (!this.taskId) return;

    this.loading = true;
    this.taskService.getTaskById(this.taskId).subscribe({
      next: (task) => {
        this.taskForm.patchValue({
          title: task.title,
          description: task.description || '',
          isCompleted: task.isCompleted
        });
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load task';
        this.loading = false;
        console.error(err);
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;
    this.error = null;

    if (this.taskForm.invalid) {
      return;
    }

    const formValue = this.taskForm.value;
    const task: TaskItem = {
      title: formValue.title.trim(),
      description: formValue.description?.trim() || '',
      isCompleted: formValue.isCompleted
    };

    if (this.isEditMode && this.taskId) {
      this.updateTask(task);
    } else {
      this.createTask(task);
    }
  }

  createTask(task: TaskItem): void {
    this.loading = true;
    this.taskService.createTask(task).subscribe({
      next: (createdTask) => {
        this.loading = false;
        this.router.navigate(['/tasks']);
      },
      error: (err) => {
        this.error = err.message || 'Failed to create task';
        this.loading = false;
        console.error(err);
      }
    });
  }

  updateTask(task: TaskItem): void {
    if (!this.taskId) return;

    this.loading = true;
    this.taskService.updateTask(this.taskId, task).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/tasks']);
      },
      error: (err) => {
        this.error = err.message || 'Failed to update task';
        this.loading = false;
        console.error(err);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/tasks']);
  }

  get titleControl() {
    return this.taskForm.get('title');
  }

  get descriptionControl() {
    return this.taskForm.get('description');
  }
}
