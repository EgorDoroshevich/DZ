import { Component, OnInit, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { TodoItem } from '../todo-item/todo-item';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TextFieldModule } from '@angular/cdk/text-field';
import { MatSelectModule } from '@angular/material/select';
import { TooltipDirective } from '../../shared/directive/tooltip';
import { FormField, form } from '@angular/forms/signals';
import { TodoCreateItem, formModel } from '../../shared/todo-create-item/todo-create-item';
import { TodoStore } from '../../core/custom-store/todo-store';

export type filter = 'InProgress' | 'Completed' | null;

@Component({
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    TodoItem,
    MatProgressSpinnerModule,
    MatSelectModule,
    TextFieldModule,
    TooltipDirective,
    FormField,
    TodoCreateItem,
  ],
  selector: 'app-todo-list',
  styleUrl: './todo-list.css',
  templateUrl: './todo-list.html',
})
export class TodoList implements OnInit {
  private readonly store = inject(TodoStore);

  readonly filterOptions: filter[] = ['InProgress', 'Completed'];
  readonly model = signal<{ status: filter }>({ status: null });
  readonly filterForm = form(this.model);
  readonly selectedItemId = signal<number | null>(null);

  constructor() {
    effect(() => {
      const filter = this.filterForm.status().value();
      this.store.getToDoList(filter);
    });
  }

  ngOnInit(): void {
    this.store.getToDoList(null);
  }

  addNote(value: formModel) {
    if (value.text.length === 0) return;
    this.store.addCardItem({
      text: value.text,
      description: value.description,
      status: 'Completed',
    });
  }

  deleteNote(id: number) {
    if (!id) return;
    this.store.deleteCardItem(id);
  }

  selectItem(id: number | null) {
    this.selectedItemId.set(id);
  }
}
