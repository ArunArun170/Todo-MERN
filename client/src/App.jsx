import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');

  // Change this line:
const API_URL = 'https://todo-mern-31pi.onrender.com/api/todos';
  // Fetch all tasks on load
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(API_URL);
    setTodos(res.data);
  };

  const addTask = async () => {
    if (!task.trim()) return;
    const res = await axios.post(API_URL, { task });
    setTodos([...todos, res.data]);
    setTask('');
  };

  const toggleComplete = async (id, completed) => {
    const res = await axios.put(`${API_URL}/${id}`, { completed: !completed });
    setTodos(todos.map(t => t._id === id ? res.data : t));
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    setTodos(todos.filter(t => t._id !== id));
  };

  

  return (
    <div className="app-container">
      <div className="main-card">
        <h1>My To-Do List</h1>
        <div className="input-section">
          <input 
            type="text" 
            placeholder="Enter Task" 
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="add-btn" onClick={addTask}>+ Add</button>
        </div>
      </div>

      <div className="list-container">
        {todos.map((todo) => (
          <div key={todo._id} className="todo-item">
            <div className="item-left" onClick={() => toggleComplete(todo._id, todo.completed)}>
              <span className={`custom-checkbox ${todo.completed ? 'checked' : ''}`}>
                {todo.completed && '✔'}
              </span>
              <span className={`task-text ${todo.completed ? 'strikethrough' : ''}`}>
                {todo.task}
              </span>
            </div>
            <div className="item-right">
              {todo.completed && <span className="done-badge">Done</span>}
              <button className="delete-btn" onClick={() => deleteTodo(todo._id)}>
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;