import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { TodoItem } from '../todo-item/todo-item';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { timer } from 'rxjs';
import { ButtonComponent } from '../../shared/button-component/button-component';
import { TextFieldModule } from '@angular/cdk/text-field';
import { MatSelectModule } from '@angular/material/select';
import { TooltipDirective } from '../../shared/directive/tooltip';
import { TodoListItem } from '../model/interface';
import { TodoService } from '../../services/todo-service';
import { ToastService } from '../../services/toast-service';

@Component({
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    TodoItem,
    MatProgressSpinnerModule,
    ButtonComponent,
    MatSelectModule,
    TextFieldModule,
    TooltipDirective,
  ],
  selector: 'app-todo-list',
  styleUrl: './todo-list.css',
  templateUrl: './todo-list.html',
})
export class TodoList implements OnInit {
  private destroyRef = inject(DestroyRef);
  private readonly toast = inject(ToastService);
  readonly service = inject(TodoService);

  readonly items = signal<TodoListItem[]>(this.service.todoListItem);

  readonly selectedItemId = signal<number | null>(null);
  readonly isLoading = signal<boolean>(false);
  note = '';
  description = '';

  ngOnInit(): void {
    this.isLoading.set(true);

    timer(2000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.isLoading.set(false));
  }

  addNote() {
    if (this.note.length === 0) return;
    const maxId = this.items().reduce((max, item) => Math.max(max, item.id), 0);
    const value = { id: maxId + 1, text: this.note, description: this.description };
    this.items.update((todoListItem: TodoListItem[]) => {
      return [...todoListItem, value];
    });
    this.toast.success('Заметка добавлена');
    this.note = '';
    this.description = '';
  }

  deleteNote(id: number) {
    if (!id) return;
    const deletedItems = this.items().filter((item) => item.id !== id);
    this.items.set(deletedItems);
    this.toast.success('Заметка удалена');
  }

  selectItem(id: number | null) {
    this.selectedItemId.set(id);
  }
}
