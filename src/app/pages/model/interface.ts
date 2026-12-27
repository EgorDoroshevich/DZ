export type TodoStatus = 'InProgress' | 'Completed';

export interface TodoListItem {
  id: number;
  text: string;
  description: string;
  status: TodoStatus;
}
export type ToastSeverity = 'success' | 'error' | 'warn' | 'info';

export interface ToastMessage {
  id: number;
  severity: ToastSeverity;
  summary: string;
  detail: string;
  life: number;
}
