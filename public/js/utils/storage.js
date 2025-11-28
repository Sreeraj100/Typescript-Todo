export class Storage {
    static save(todos) {
        localStorage.setItem('todos', JSON.stringify(todos));
    }
    static load() {
        const data = localStorage.getItem('todos');
        return data ? JSON.parse(data) : [];
    }
}
