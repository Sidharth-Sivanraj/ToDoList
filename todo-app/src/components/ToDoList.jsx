import ToDoItem from "./ToDoItem";

function ToDoList({
  tasks,
  deleteTask,
  toggleComplete,
  editTask,
}) {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p className="empty">
          No tasks added yet.
        </p>
      ) : (
        tasks.map((task) => (
          <ToDoItem
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
            editTask={editTask}
          />
        ))
      )}
    </div>
  );
}

export default ToDoList;