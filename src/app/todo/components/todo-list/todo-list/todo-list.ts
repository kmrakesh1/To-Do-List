import { Component, inject } from '@angular/core';
import { TodoStats } from '../../todo-stats/todo-stats/todo-stats';
import { TodoService } from '../../../services/todo';
import { TodoFilter } from '../../todo-filter/todo-filter/todo-filter';

@Component({
  selector: 'app-todo-list',
  imports: [TodoStats],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss'
})
export class TodoList {
  private readonly todoService = inject(TodoService);
  readonly todos = this.todoService.filteredTodos;
  readonly stats = this.todoService.stats;
  

  removeTodo(id:string){
    this.todoService.removeTodo(id);
  }

  toggleTodo(id:string){
    this.todoService.toggleTodo(id);
  }

  renameTodo(id:string, title: string){
    this.todoService.renameTodo(id, title);
  }
}
