"use client"

import { useState, useEffect } from "react"
import axios from "axios"

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState("")

  // Fetch all tasks from backend
  useEffect(() => {
    axios
      .get("/api/tasks")
      .then((res) => setTasks(res.data))
      .catch((err) => console.error("Error fetching tasks:", err))
  }, [])

  // Add new task
  const addTask = async () => {
    if (!newTask.trim()) return
    const res = await axios.post("/api/tasks", { title: newTask })
    setTasks([...tasks, res.data])
    setNewTask("")
  }

  // Delete task
  const deleteTask = async (id) => {
    await axios.delete(`/api/tasks/${id}`)
    setTasks(tasks.filter((t) => t._id !== id))
  }

  // Toggle completion
  const toggleTask = async (id) => {
    const task = tasks.find((t) => t._id === id)
    const res = await axios.put(`/api/tasks/${id}`, { completed: !task.completed })
    setTasks(tasks.map((t) => (t._id === id ? res.data : t)))
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>📝 To-Do List (Vite + React)</h1>
      <input
        type="text"
        placeholder="Add new task"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        style={{ padding: "8px", width: "250px", marginRight: "10px" }}
      />
      <button onClick={addTask}>Add</button>

      <ul style={{ listStyleType: "none", marginTop: "30px" }}>
        {tasks.map((task) => (
          <li key={task._id} style={{ marginBottom: "10px" }}>
            <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task._id)} />
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                marginLeft: "10px",
              }}
            >
              {task.title}
            </span>
            <button onClick={() => deleteTask(task._id)} style={{ marginLeft: "10px" }}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
