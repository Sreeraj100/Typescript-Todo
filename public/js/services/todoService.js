import { Todo } from '../models/todo.js';
import { Storage } from '../utils/storage.js';
export class TodoService {
    constructor() {
        this.todos = [];
        // Recreate Todo instances from plain objects
        const loaded = Storage.load();
        this.todos = loaded.map((t) => new Todo(t.id, t.title, t.completed));
    }
    add(title) {
        const todo = new Todo(Date.now(), title);
        this.todos.push(todo);
        Storage.save(this.todos);
    }
    toggle(id) {
        const todo = this.todos.find((t) => t.id === id);
        if (todo) {
            todo.toggle();
            Storage.save(this.todos);
        }
    }
    delete(id) {
        this.todos = this.todos.filter((t) => t.id !== id);
        Storage.save(this.todos);
    }
    getAll() {
        return this.todos;
    }
}
