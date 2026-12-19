import { Service, inject } from '@angular/core';
import { TodoListItem, TodoStatus } from '../pages/model/interface';
import { MOCK_ARR } from '../pages/constatns/constants';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class TodoService {
  readonly http = inject(HttpClient);
  readonly url = `http://localhost:3000/todoList`;
  readonly items = MOCK_ARR;

  getToDoList(status: TodoStatus | null): Observable<TodoListItem[]> {
    if (status === null) {
      return this.http.get<TodoListItem[]>(this.url);
    } else {
      return this.http.get<TodoListItem[]>(this.url, { params: { status } });
    }
  }

  addItem(item: Omit<TodoListItem, 'id'>): Observable<TodoListItem> {
    return this.http.post<TodoListItem>(this.url, item);
  }

  updateToDoItem(item: TodoListItem) {
    return this.http.patch<TodoListItem>(`${this.url}/${item.id}`, item);
  }

  deleteItem(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
