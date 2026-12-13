
import React, { useState } from "react";
import "./App.css";

function App() {
  const [command, setCommand] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const createTask = async () => {
    if (!command.trim()) return;

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "http://localhost:5000/api/v1/prompt",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ prompt:command })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create task");
      }

      setTasks(prev => [result.task, ...prev]);
      setCommand("");
      setMessage("Task created successfully!");

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h2>TaskFlow</h2>
        <span>AI Task Manager</span>
      </header>

      <main className="container">
        <div className="welcome">
          <h1>Manage your tasks</h1>
          <p>Just describe what you want to get done.</p>
        </div>

        <div className="command-box">
          <textarea
            placeholder="e.g. Create a high priority task to complete login API by tomorrow..."
            value={command}
            onChange={e => setCommand(e.target.value)}
          />

          <div className="command-footer">
            <span>Describe your task in natural language</span>

            <button
              onClick={createTask}
              disabled={loading || !command.trim()}
            >
              {loading ? "Creating..." : "+ Create Task"}
            </button>
          </div>
        </div>

        {message && <p className="message">{message}</p>}

        <div className="examples">
          <p>Try these commands:</p>

          <button onClick={() => setCommand(
            "Create a task to complete login API by tomorrow"
          )}>
            Complete login API
          </button>

          <button onClick={() => setCommand(
            "Create a high priority task for payment testing"
          )}>
            Payment testing
          </button>

          <button onClick={() => setCommand(
            "Create a task to fix dashboard bugs by Friday"
          )}>
            Fix dashboard bugs
          </button>
        </div>

        <section className="tasks-section">
          <div className="tasks-heading">
            <h2>My Tasks</h2>
            <span>{tasks.length} tasks</span>
          </div>

          {tasks.length === 0 ? (
            <div className="empty">
              <h3>No tasks yet</h3>
              <p>Your created tasks will appear here.</p>
            </div>
          ) : (
            tasks.map((task, index) => (
              <div className="task-card" key={task.id || index}>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description || "No description"}</p>
                </div>

                <div className="task-meta">
                  <span>{task.priority || "Normal"}</span>
                  <span>{task.status || "Pending"}</span>
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
