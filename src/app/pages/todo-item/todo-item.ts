import { Component, OnInit, inject, input, output, signal } from '@angular/core';
import { ButtonComponent } from '../../shared/button-component/button-component';
import { ActionButtonComponent } from '../../shared/action-button-component/action-button-component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormField, form } from '@angular/forms/signals';
import { TodoStore } from '../../core/custom-store/todo-store';

interface CheckBox {
  checkbox: boolean;
}

@Component({
  imports: [FormsModule, ButtonComponent, ActionButtonComponent, ReactiveFormsModule, FormField],
  selector: 'app-todo-item',
  styleUrl: './todo-item.css',
  templateUrl: './todo-item.html',
})
export class TodoItem implements OnInit {
  private readonly store = inject(TodoStore);

  readonly text = input<string>('');
  readonly description = input<string>('');
  readonly status = input<'InProgress' | 'Completed'>('InProgress');
  readonly id = input<number>(0);
  readonly selectedItemId = input<number | null>(null);
  readonly buttonClick = output<number>();
  readonly selectItem = output<number | null>();
  readonly currentClick = signal<boolean>(false);
  readonly draft = signal<string>('');
  readonly model = signal<CheckBox>({ checkbox: false });
  readonly checkboxForm = form(this.model);

  ngOnInit() {
    this.model.set({ checkbox: this.status() === 'InProgress' });
  }

  dblClick() {
    this.draft.set(this.text());
    this.currentClick.update((dbl) => !dbl);
  }

  toggleStatus() {
    const inProgerss = this.checkboxForm.checkbox().value();
    this.store.updateCardItem({
      id: this.id(),
      text: this.text(),
      description: this.description(),
      status: inProgerss ? 'InProgress' : 'Completed',
    });
  }

  save(id: number) {
    const inProgerss = this.checkboxForm.checkbox().value();
    this.store.updateCardItem({
      id: id,
      text: this.draft(),
      description: this.description(),
      status: inProgerss ? 'InProgress' : 'Completed',
    });
    this.currentClick.set(false);
  }
}
