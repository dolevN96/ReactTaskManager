import { useState } from "react";
import "./TaskInput.css";

function TaskInput({ addTask }) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addTask(inputValue);
      setInputValue("");
    }
  };

  return (
    <form className="task-input-container" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input-field"
        placeholder="Enter a new task"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        autoFocus
      />
      <button type="submit" className="task-input-button">
        Add
      </button>
    </form>
  );
}

export default TaskInput;
