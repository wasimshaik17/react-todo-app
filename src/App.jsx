import { useState, useEffect } from "react";
import "./App.css";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import { FaTasks } from "react-icons/fa";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    if (!text.trim()) return;
    setTasks([...tasks, { text, completed: false }]);
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const clearAll = () => setTasks([]);

  return (
    <div className="app">
      <h1><FaTasks /> Todo App</h1>

      <TodoInput addTask={addTask} />

      <div className="stats">
        <div className="card">
          <p>Total</p>
          <h3>{tasks.length}</h3>
        </div>

        <div className="card">
          <p>Completed</p>
          <h3>{tasks.filter(t => t.completed).length}</h3>
        </div>

        <button className="clear-btn" onClick={clearAll}>
          Clear All
        </button>
      </div>

      <TodoList
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
      />
    </div>
  );
}

export default App;