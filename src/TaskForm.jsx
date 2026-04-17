import { useState } from "react"

function TaskForm ({ onAddTask }) {
    const [input, setInput] = useState("")
    const addNewTask = (event) => {event.preventDefault();
        if (input.trim() === "") return;

        const newTask = {
    id: Date.now(),
    text: input,      
    completed: false
  };

    onAddTask(newTask)
    console.log("Envoyé", input)
    setInput("")
    };

    return (
        <form className="todo-input" onSubmit={addNewTask}>
            <input type="text" value={input} onChange={(event) => setInput(event.target.value)}
                placeholder="Ajouter une nouvelle tâche"></input>
                <button type="submit">Ajouter</button>
        </form>
        );
    }

    export default TaskForm;