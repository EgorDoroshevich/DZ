import { Service } from '@angular/core';
import { TodoListItem } from '../pages/model/interface';

@Service()
export class TodoService {
  todoListItem: TodoListItem[] = [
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
  ];

  getToDoList() {
    return this.todoListItem;
  }

  updateToDoList(item: TodoListItem) {
    this.todoListItem.push(item);
  }
}
