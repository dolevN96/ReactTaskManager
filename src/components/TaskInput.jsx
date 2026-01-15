import { useState } from "react";
import "./TaskInput.css";

function TaskInput({ addTask }) {
  const [inputValue, setInputValue] = useState("");

  const handleAddTask = () => {
    if (inputValue.trim()) {
      addTask(inputValue);
      setInputValue("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddTask();
    }
  };

  return (
    <div className="task-input-container">
      <input
        type="text"
        className="task-input-field"
        placeholder="Enter a new task"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <button className="task-input-button" onClick={handleAddTask}>
        Add
      </button>
    </div>
  );
}

export default TaskInput;
