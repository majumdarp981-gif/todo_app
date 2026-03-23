import type { Todo } from "../App";

type Props = {
  todo: Todo;
  toggleTodo: (id: number) => void;
  removeTodo: (id: number) => void;
};

function TodoItem({ todo, toggleTodo, removeTodo }: Props) {
  return (
    <li className="todo-item">

      <span
        onClick={() => toggleTodo(todo.id)}
        className={todo.completed ? "completed" : ""}
      >
        {todo.text}
      </span>

      <button
        className="delete-btn"
        onClick={() => removeTodo(todo.id)}
      >
        Delete
      </button>

    </li>
  );
}

export default TodoItem;