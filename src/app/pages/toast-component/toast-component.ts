import { Component, computed, inject } from '@angular/core';
import { ToastService } from '../../services/toast-service';

@Component({
  imports: [],
  selector: 'app-toast-component',
  styleUrl: './toast-component.css',
  templateUrl: './toast-component.html',
})
export class ToastComponent {
  private readonly toast = inject(ToastService);

  readonly messages = computed(() => this.toast.messages());
}
