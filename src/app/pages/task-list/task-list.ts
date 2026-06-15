
import { Component, signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import{CommonModule} from'@angular/common';
import { TaskService } from '../../services/task.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-task-list',
  standalone:true,
  imports:[CommonModule,RouterLink], 
 templateUrl: './task-list.html'
})
export class TaskList {

  tasks = signal<any[]>([]);

  constructor(
    public authService: AuthService,
    private taskService: TaskService,
    
  
      
  ) {}

  ngOnInit() {
    
  console.log("TaskList Loaded");

  this.taskService.getTasks().subscribe({
    next: (data: any) => {  
      console.log("API RESPONSE =", data);

     
  this.tasks.set(data); 
 
      console.log("TASKS =", this.tasks);
      console.log("LENGTH =", this.tasks.length);
       

    },

    error: (err) => {
      console.log("API ERROR =", err);
    }
  });

}


  deleteTask(id: string) {
       console.log("Delete clicked:", id);

     this.taskService.deleteTask(id).subscribe({
     next: () => {

        this.tasks.set(this.tasks().filter(
          task => task._id !== id
        ));

     console.log('Task deleted');

       },
      error: (err) => {
         console.log(err);
       }
     });

 }

}