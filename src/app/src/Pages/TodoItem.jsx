import { Pencil, Trash2, Check, X } from 'lucide-react';

function TodoItem({
  todo,
}) {
  return (
    <li className="todo-item">
          <strong>{todo.title}</strong>
          <p>{todo.description}</p>
    </li>
  );
}

export default TodoItem;
