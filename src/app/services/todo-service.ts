import { Service, signal } from '@angular/core';
import { TodoListItem } from '../pages/model/interface';

@Service()
export class TodoService {
  readonly todoListItem = signal<TodoListItem[]>([
    {
      id: 1,
      text: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae ea assumenda, reiciendis, ullam cupiditate nemo blanditiis inventore minus facere odit minima, fugit consequatur perferendis odio',
      description: 'sit amet consectetur adipisicing elit',
    },
    {
      id: 2,
      text: 'Lorem, ipsum dolor sit amet cupiditate nemo blanditiis inventore minus facere odit minima, fugit consequatur perferendis odio',
      description: 'sit amet djshdvjn sdvn sdk adipisicing elit',
    },
    {
      id: 3,
      text: 'Lorem molestiae ea assumenda, reiciendis, ullam cupiditate nemo blanditiis inventore minus facere odit minima, fugit consequatur perferendis odio',
      description: 'sit amet djshdvjn sdvn sdk ef kjef  adipisicing elit',
    },
  ]);

  getToDoList() {
    return this.todoListItem;
  }

  // исправил имя на обновить 1 айтем ))
  updateToDoItem(item: TodoListItem) {
    this.todoListItem.update((curr) => curr.map((i) => (i.id === item.id ? item : i)));
  }

  addItem(item: TodoListItem) {
    return this.todoListItem.update((curr) => [...curr, item]);
  }

  deleteItem(id: number) {
    return this.todoListItem.update((item) => item.filter((i) => i.id !== id));
  }
}
