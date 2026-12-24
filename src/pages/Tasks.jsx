
import { useState, useEffect } from "react";

function Tasks() {

  // Load previously saved tasks from localStorage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("campustrack_tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Store form input values
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");

  // Store the ID of the task currently being edited
  const [editingTaskId, setEditingTaskId] = useState(null);

  // Save tasks whenever the tasks array changes
  useEffect(() => {
    localStorage.setItem("campustrack_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task or update an existing task
  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "") {
      return;
    }

    if (editingTaskId !== null) {

      setTasks(tasks.map((task) =>
        task.id === editingTaskId
          ? { ...task, title, dueDate, priority }
          : task
      ));

      setEditingTaskId(null);

    } else {

      const newTask = {
        id: Date.now(),
        title: title.trim(),
        dueDate,
        priority,
        completed: false
      };

      setTasks([...tasks, newTask]);
    }

    // Clear the form
    setTitle("");
    setDueDate("");
    setPriority("Medium");
  }

  // Delete a task
  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));

    if (editingTaskId === id) {
      cancelEdit();
    }
  }

  // Mark a task as completed or pending
  function toggleComplete(id) {
    setTasks(tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  }

  // Load a task into the form for editing
  function editTask(task) {
    setTitle(task.title);
    setDueDate(task.dueDate);
    setPriority(task.priority);
    setEditingTaskId(task.id);
  }

  // Cancel editing
  function cancelEdit() {
    setTitle("");
    setDueDate("");
    setPriority("Medium");
    setEditingTaskId(null);
  }

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  return (
    <div className="tasks-page">

      <div className="tasks-header">
        <h1>Task Management</h1>
        <p>Organize your daily activities and stay productive.</p>
      </div>

      {/* Task summary */}
      <div className="task-stats">

        <div className="stat-card">
          <h3>Total Tasks</h3>
          <h2>{tasks.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <h2>{completedCount}</h2>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <h2>{pendingCount}</h2>
        </div>

      </div>

      {/* Add or edit task form */}
      <form className="task-form" onSubmit={handleSubmit}>

        <h2>
          {editingTaskId !== null ? "Edit Task" : "Add New Task"}
        </h2>

        <input
          type="text"
          placeholder="Enter task name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="form-row">

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>

        </div>

        <div className="form-buttons">

          <button type="submit" className="add-task-btn">
            {editingTaskId !== null ? "Update Task" : "Add Task"}
          </button>

          {editingTaskId !== null && (
            <button
              type="button"
              className="cancel-btn"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}

        </div>

      </form>

      {/* Display tasks */}
      <div className="task-list">

        <h2>My Tasks</h2>

        {tasks.length === 0 ? (
          <p className="empty-message">
            No tasks added yet. Add your first task!
          </p>
        ) : (

          tasks.map((task) => (

            <div
              className={`task-item ${task.completed ? "completed" : ""}`}
              key={task.id}
            >

              <div className="task-details">

                <h3>{task.title}</h3>

                <p>
                  Due Date: {task.dueDate || "Not specified"}
                </p>

                <span className={`priority ${task.priority.toLowerCase()}`}>
                  {task.priority} Priority
                </span>

              </div>

              <div className="task-actions">

                <button
                  onClick={() => toggleComplete(task.id)}
                  className="complete-btn"
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>

                <button
                  onClick={() => editTask(task)}
                  className="edit-btn"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="delete-btn"
                >
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Tasks;
