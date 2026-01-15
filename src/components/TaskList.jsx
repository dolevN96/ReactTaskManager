import TaskItem from "./TaskItem";
import "./TaskList.css";

function TaskList({ tasks, deleteTask, toggleTask, editTask }) {
  return (
    <div className="task-list-container">
      {tasks.length === 0 ? (
        <p className="task-list-empty">No tasks yet. Add one to get started!</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              deleteTask={deleteTask}
              toggleTask={toggleTask}
              editTask={editTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
