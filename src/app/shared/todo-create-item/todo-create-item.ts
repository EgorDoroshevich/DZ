import { Component, output, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { ButtonComponent } from '../button-component/button-component';
import { TooltipDirective } from '../directive/tooltip';
import { MatInput } from '@angular/material/input';
export interface formModel {
  text: string;
  description: string;
}
@Component({
  imports: [FormField, MatFormField, MatLabel, MatInput, ButtonComponent, TooltipDirective],
  selector: 'app-todo-create-item',
  styleUrl: './todo-create-item.css',
  templateUrl: './todo-create-item.html',
})
export class TodoCreateItem {
  readonly model = signal<formModel>({ text: '', description: '' });
  readonly formField = form(this.model);
  readonly formSubmit = output<formModel>();

  onSubmit(event: Event) {
    event.preventDefault();
    this.formSubmit.emit(this.model());
    this.model.set({ text: '', description: '' });
  }
}
