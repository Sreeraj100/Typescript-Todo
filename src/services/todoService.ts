import { Todo } from '../models/todo';
import { Storage } from '../utils/storage';

export class TodoService {
  todos: Todo[] = [];

  constructor() { 
   
    const loaded = Storage.load();
    this.todos = loaded.map(
      (t: any) => new Todo(t.id, t.title, t.completed)
    );
  }

  add(title: string): void {
    const todo = new Todo(Date.now(), title);
    this.todos.push(todo);
    Storage.save(this.todos);
  }

  toggle(id: number): void {
    const todo = this.todos.find((t) => t.id === id);
    if (todo) {
      todo.toggle();
      Storage.save(this.todos);
    }
  }

  delete(id: number): void {
    this.todos = this.todos.filter((t) => t.id !== id);
    Storage.save(this.todos);
  }

  getAll(): Todo[] {
    return this.todos;
  }
}
