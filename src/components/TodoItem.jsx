import { FaTrash, FaCheckCircle } from "react-icons/fa";

function TodoItem({ task, index, toggleTask, deleteTask }) {
  return (
    <li className={task.completed ? "completed" : ""}>
      <span onClick={() => toggleTask(index)}>
        {task.completed ? <FaCheckCircle /> : "⬜"} {task.text}
      </span>
      <button onClick={() => deleteTask(index)}>
        <FaTrash />
      </button>
    </li>
  );
}

export default TodoItem;