import { useState } from "react";

function ToDoItem({
  task,
  deleteTask,
  toggleComplete,
  editTask,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] =
    useState(task.text);

  const saveEdit = () => {
    if (!editedText.trim()) return;

    editTask(task.id, editedText);
    setIsEditing(false);
  };

  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() =>
          toggleComplete(task.id)
        }
      />

      {isEditing ? (
        <input
          className="edit-input"
          value={editedText}
          onChange={(e) =>
            setEditedText(e.target.value)
          }
        />
      ) : (
        <span
          className={
            task.completed
              ? "completed"
              : ""
          }
        >
          {task.text}
        </span>
      )}

      <div className="buttons">
        {isEditing ? (
          <button
            className="save-btn"
            onClick={saveEdit}
          >
            Save
          </button>
        ) : (
          <button
            className="edit-btn"
            onClick={() =>
              setIsEditing(true)
            }
          >
            Edit
          </button>
        )}

        <button
          className="delete-btn"
          onClick={() =>
            deleteTask(task.id)
          }
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ToDoItem;