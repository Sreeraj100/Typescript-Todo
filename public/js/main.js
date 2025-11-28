import { TodoService } from './services/todoService.js';
const todoService = new TodoService();
const input = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('todoList');
function render() {
    list.innerHTML = '';
    todoService.getAll().forEach((todo) => {
        const li = document.createElement('li');
        li.textContent = todo.title;
        if (todo.completed)
            li.classList.add('done');
        const toggleBtn = document.createElement('button');
        toggleBtn.textContent = todo.completed ? 'Undo' : 'Done';
        toggleBtn.onclick = () => {
            todoService.toggle(todo.id);
            render();
        };
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.onclick = () => {
            todoService.delete(todo.id);
            render();
        };
        li.appendChild(toggleBtn);
        li.appendChild(delBtn);
        list.appendChild(li);
    });
}
addBtn.onclick = () => {
    if (input.value.trim() !== '') {
        todoService.add(input.value.trim());
        input.value = '';
        render();
    }
};
render();
