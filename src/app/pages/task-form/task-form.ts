import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {

  taskId: string | null = null;

  task = {
    title: '',
    description: '',
    status: 'To Do'
  };

  constructor(
    private taskService: TaskService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {

    this.taskId = this.route.snapshot.paramMap.get('id');

    console.log('ID =', this.taskId);

    if (this.taskId) {

      this.taskService.getTaskById(this.taskId)
        .subscribe({
          next: (data: any) => {
            console.log(data);

            this.task = {
              title: data.title,
              description: data.description,
              status: data.status
            };
          },
          error: (err: any) => {
            console.log(err);
          }
        });

    }
  }

  saveTask() {

    if (this.taskId) {

      this.taskService.updateTask(this.taskId, this.task)
        .subscribe({
          next: (data) => {
            console.log('Task Updated', data);
          },
          error: (err: any) => {
            console.log(err);
          }
        });

    } else {

      this.taskService.createTask(this.task)
        .subscribe({
          next: (data) => {
            console.log('Task Created', data);
          },
          error: (err: any) => {
            console.log(err);
          }
        });

    }
  }
}