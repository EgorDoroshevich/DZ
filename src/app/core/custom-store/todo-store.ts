import { Injectable, inject, signal } from '@angular/core';
import { TodoListItem, TodoStatus } from '../../pages/model/interface';
import { TodoService } from '../../services/todo-service';
import { ToastService } from '../../services/toast-service';

@Injectable({ providedIn: 'root' })
export class TodoStore {
  private readonly service = inject(TodoService);
  private readonly toast = inject(ToastService);
  private readonly _items = signal<TodoListItem[]>([]);
  private readonly _isLoading = signal<boolean>(false);

  readonly items = this._items.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();

  getToDoList(params: TodoStatus | null): void {
    this._isLoading.set(true);
    this.service.getToDoList(params).subscribe({
      next: (value) => {
        this._items.set(value);
        this._isLoading.set(false);
      },
      error: () => {
        this.toast.error('Не удалось получить список');
        this._isLoading.set(false);
      },
    });
  }

  addCardItem(item: Omit<TodoListItem, 'id'>): void {
    this._isLoading.set(true);
    this.service.addItem(item).subscribe({
      next: () => {
        this._isLoading.set(false);
        this.getToDoList(null);
        this.toast.success('Карточка добавлена');
      },
      error: () => {
        this._isLoading.set(false);
        this.toast.error('Не удалось добавить карточку');
      },
    });
  }

  updateCardItem(item: TodoListItem): void {
    this._isLoading.set(true);
    this.service.updateToDoItem(item).subscribe({
      next: () => {
        this._isLoading.set(false);
        this.getToDoList(null);
        this.toast.success('Карточка обновлена');
      },
      error: () => {
        this._isLoading.set(false);
        this.toast.error('Не удалось обновить карточку');
      },
    });
  }

  deleteCardItem(id: number): void {
    this._isLoading.set(true);
    this.service.deleteItem(id).subscribe({
      next: () => {
        this._isLoading.set(false);
        this.getToDoList(null);
        this.toast.success('Карточка удалена');
      },
      error: () => {
        this._isLoading.set(false);
        this.toast.error('Не удалось удалить карточку');
      },
    });
  }
}
