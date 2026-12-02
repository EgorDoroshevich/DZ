import { Component, inject, input, output, signal } from '@angular/core';
import { ButtonComponent } from '../../shared/button-component/button-component';
import { ActionButtonComponent } from '../../shared/action-button-component/action-button-component';
import { TodoService } from '../../services/todo-service';
import { ToastService } from '../../services/toast-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, ButtonComponent, ActionButtonComponent],
  selector: 'app-todo-item',
  styleUrl: './todo-item.css',
  templateUrl: './todo-item.html',
})
export class TodoItem {
  private readonly service = inject(TodoService);
  private readonly toast = inject(ToastService);
  readonly text = input<string>('');
  readonly description = input<string>('');
  readonly id = input<number>(0);
  readonly selectedItemId = input<number | null>(null);

  readonly buttonClick = output<number>();
  readonly selectItem = output<number | null>();
  readonly currentClick = signal<boolean>(false);
  readonly draft = signal<string>('');

  dblClick() {
    this.draft.set(this.text());
    this.currentClick.update((dbl) => !dbl);
  }

  save(id: number) {
    this.service.updateToDoList({
      id: id,
      text: this.draft(),
      description: this.description(),
    });
    this.currentClick.set(false);
    this.toast.success('Заметка изменена');
  }
}
