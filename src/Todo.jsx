import { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [error, setError] = useState("");
  const [tasksList, setTasksList] = useState([]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setTask(value);

    if (value.length > 0 && value.length < 3) {
      setError("Task Must be greater Than 3 characters");
    } else {
      setError("");
    }
  };

  const addTask = () => {
    setTasksList([...tasksList, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTasksList(tasksList.filter((_, i) => i !== index));
  };

  return (
    <>
      <h1>Total Tasks: {tasksList.length}</h1>
      
      <input 
        type="text" 
        value={task} 
        onChange={handleInputChange} 
        placeholder="Type Your New Task" 
      />
      
      {error && <p style={{ color: "red" }}>{error}</p>}
      
      <button 
        onClick={addTask} 
        disabled={error !== "" || task.length === 0}
      >
        Add Task
      </button>

      <ul>
        {tasksList.map((t, index) => (
          <li key={index}>
            {t} 
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TodoApp;