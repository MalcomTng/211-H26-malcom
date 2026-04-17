import { useState } from "react"
import TaskForm from "./TaskForm"
import TaskList from "./TaskList"
import "./App.css"

function App() {
    const [tasks, setTasks] = useState([]);

    const addNewTask = (newTask) => {
  setTasks([...tasks, newTask]);
};

  const toggleTask = (id) => {
    const newTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(newTasks)
  };
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  };
    return (
      <div className="container">
        <header>
          <h1>Liste de tâches</h1>
        </header>

        <TaskForm onAddTask={addNewTask} />
        <TaskList
          tasks={tasks}
          onToggle={toggleTask}
          onDelete={deleteTask} />
      </div>
    );
}
 


export default App;
