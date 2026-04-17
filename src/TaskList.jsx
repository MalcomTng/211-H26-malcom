import TaskItem from "./TaskItem"


function TaskList({ tasks = [], onToggle, onDelete }) {
    if (tasks.length === 0) {
        return <p style={{textAlign: 'center'}}>Aucune tâche</p>;
    }

    return (
        <ul className="todo-list">
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
        ))}
        </ul>
    );
}
export default TaskList;