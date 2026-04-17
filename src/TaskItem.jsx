
function TaskItem ({ task, onToggle, onDelete }) {
    return (
       <li className="todo-item">
  <span className={task.completed ? "todo-text done" : "todo-text"}>
    {task.text}
  </span>
        <div className="todo-buttons"> 
            <button className="done-button" onClick={() => onToggle(task.id)}>✅</button>
            <button className="delete-button" onClick={() => onDelete(task.id)}>❌</button>
        </div>
        </li>
    );
}
 export default TaskItem;