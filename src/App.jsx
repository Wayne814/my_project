import React, { useState } from "react";
import "./App.css";
import AddTask from "./components/AddTask"; 
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);


  const addTask = (input) => {
    const newTask = {
      uniqueId: Date.now(),
      text: input,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };


  const deleteTask = (uniqueId) => {
    setTasks(tasks.filter((t) => t.uniqueId !== uniqueId));
  };


  const toggleTask = (uniqueId) => {
    setTasks(
      tasks.map((t) =>
        t.uniqueId === uniqueId
          ? { ...t, completed: !t.completed }
          : t
      )
    );
  };

  return (
    <div className="container">
      <h1>Todo List</h1>
      <AddTask addTask={addTask} />
      <TaskList 
        tasks={tasks} 
        deleteTask={deleteTask} 
        toggleTask={toggleTask} 
      />
    </div>
  );
}

export default App; 