import { Todo } from '../models/todo';

export class Storage {
  static save(todos: Todo[]): void {
    localStorage.setItem('todos', JSON.stringify(todos));
  }

  static load(): Todo[] {
    const data = localStorage.getItem('todos');
    return data ? JSON.parse(data) : [];
  }
}
