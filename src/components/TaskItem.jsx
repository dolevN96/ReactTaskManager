import { useState } from "react";
import "./TaskItem.css";

function TaskItem({ task, deleteTask, toggleTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);

  const handleSaveEdit = () => {
    if (editedText.trim()) {
      editTask(task.id, editedText);
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedText(task.text);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSaveEdit();
    } else if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  return (
    <li className={`task-item ${task.completed ? "task-item-completed" : ""}`}>
      <div className="task-item-content">
        <input
          type="checkbox"
          className="task-item-checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />
        {isEditing ? (
          <input
            type="text"
            className="task-item-edit-input"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            onKeyDown={handleKeyPress}
            autoFocus
          />
        ) : (
          <span
            className={`task-item-text ${task.completed ? "completed" : ""}`}
          >
            {task.text}
          </span>
        )}
      </div>
      <div className="task-item-buttons">
        {isEditing ? (
          <>
            <button className="task-item-save-btn" onClick={handleSaveEdit}>
              Save
            </button>
            <button className="task-item-cancel-btn" onClick={handleCancelEdit}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              className="task-item-edit-btn"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              className="task-item-delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default TaskItem;
