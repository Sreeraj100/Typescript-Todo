import { TodoService } from './services/todoService';

const todoService = new TodoService();

const input = document.getElementById('todoInput') as HTMLInputElement;
const addBtn = document.getElementById('addBtn') as HTMLButtonElement;
const list = document.getElementById('todoList') as HTMLUListElement;

function render() {
  list.innerHTML = '';
  todoService.getAll().forEach((todo) => {
    const li = document.createElement('li');
    li.textContent = todo.title;
    if (todo.completed) li.classList.add('done');

    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = todo.completed ? 'Undo' : 'Done';
    toggleBtn.classList.add('toggle-btn');
    toggleBtn.onclick = () => {
      todoService.toggle(todo.id);
      render();
    };

    const delBtn = document.createElement('button');
    delBtn.classList.add('delete-btn')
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
