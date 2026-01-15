import "./TaskFilters.css";

function TaskFilters({ filter, setFilter, itemsLeft, clearCompleted }) {
  const itemsText = itemsLeft === 1 ? "item left" : "items left";

  return (
    <div className="task-filters-container">
      <div className="filter-buttons">
        <button
          className={`filter-button ${
            filter === "all" ? "active btn-all-active" : ""
          }`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`filter-button ${
            filter === "active" ? "active btn-active-active" : ""
          }`}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          className={`filter-button ${
            filter === "completed" ? "active btn-completed-active" : ""
          }`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>
      <div className="filters-info">
        <span className="items-left">
          {itemsLeft} {itemsText}
        </span>
        <button className="clear-completed-btn" onClick={clearCompleted}>
          Clear Completed
        </button>
      </div>
    </div>
  );
}

export default TaskFilters;
