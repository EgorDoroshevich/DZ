import { Service, signal } from '@angular/core';
import { ToastMessage, ToastSeverity } from '../pages/model/interface';

@Service()
export class ToastService {
  private readonly life = 4500;
  private nextId = 0;
  readonly messages = signal<ToastMessage[]>([]);

  success(detail: string, summary = 'Успешно'): void {
    this.showToast('success', summary, detail);
  }

  error(detail: string, summary = 'Ошибка'): void {
    this.showToast('error', summary, detail);
  }

  warn(detail: string, summary = 'Внимание'): void {
    this.showToast('warn', summary, detail);
  }

  info(detail: string, summary = 'Информация'): void {
    this.showToast('info', summary, detail);
  }

  remove(id: number): void {
    this.messages.update((list) => list.filter((m) => m.id !== id));
  }

  private showToast(
    severity: ToastSeverity,
    summary: string,
    detail: string,
    life = this.life,
  ): void {
    const id = this.nextId++;
    this.messages.update((list) => [...list, { id, severity, summary, detail, life }]);
    setTimeout(() => this.remove(id), life);
  }
}
