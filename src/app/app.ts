import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoList } from './pages/todo-list/todo-list';
import { ToastComponent } from './pages/toast-component/toast-component';

@Component({
  imports: [RouterOutlet, TodoList, ToastComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('dz1');
}
