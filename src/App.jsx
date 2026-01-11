import React, { useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState([]);

  const addTask = () => {
    if (task !== "") {
      const taskDetails = {
        id: Math.floor(Math.random() * 1000),
        value: task,
        isCompleted: false,
      };
      setTodoList([...todoList, taskDetails]);
      setTask(""); // Clear input after adding
    }
  };

  const deleteTask = (id) => {
    setTodoList(todoList.filter((t) => t.id !== id));
  };

  const completeTask = (id) => {
    const element = todoList.findIndex((elem) => elem.id === id);
    const newTodoList = [...todoList];
    newTodoList[element].isCompleted = true;
    setTodoList(newTodoList);
  };

  return (
    <div className="todo-container">
      <h2>My Tasks</h2>
      <div className="input-group">
        <input
          type="text"
          placeholder="Add a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button className="add-btn" onClick={addTask}>Add</button>
      </div>

      <ul className="list-items">
        {todoList.map((t) => (
          <li key={t.id} className={t.isCompleted ? "crossText" : "listitem"}>
            {t.value}
            <div className="actions">
              <button className="completed" onClick={() => completeTask(t.id)}>Done</button>
              <button className="delete" onClick={() => deleteTask(t.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;