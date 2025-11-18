import { Component, Inject } from '@angular/core';
import { TodoService } from '../../../services/todo';

@Component({
  selector: 'app-todo-filter',
  imports: [],
  templateUrl: './todo-filter.html',
  styleUrl: './todo-filter.scss'
})
export class TodoFilter {
  private readonly todoService = Inject(TodoService);
  protected readonly filter = this.todoService.filter;
}
