import React from "react";

function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <li className={task.completed ? "completed-task" : ""}>
      <span onClick={() => toggleTask(task.uniqueId)}>
        {task.text}
      </span>
      <button onClick={() => deleteTask(task.uniqueId)}>
        Delete
      </button>
    </li>
  );
}

export default TaskItem;