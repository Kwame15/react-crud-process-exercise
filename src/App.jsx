import { useState } from 'react'
import './App.css'

const initialTasks = [
  { id: 1, title: 'Plan the weekly sprint', priority: 'High', done: false },
  { id: 2, title: 'Review the project brief', priority: 'Medium', done: true },
  { id: 3, title: 'Send the client update', priority: 'Low', done: false },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [editingId, setEditingId] = useState(null)
  const [filter, setFilter] = useState('all')

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.done
    if (filter === 'done') return task.done
    return true
  })

  const activeTasks = tasks.filter((task) => !task.done).length

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    if (editingId !== null) {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === editingId ? { ...task, title: trimmedTitle, priority } : task,
        ),
      )
      setEditingId(null)
    } else {
      setTasks((currentTasks) => [
        {
          id: Date.now(),
          title: trimmedTitle,
          priority,
          done: false,
        },
        ...currentTasks,
      ])
    }

    setTitle('')
    setPriority('Medium')
  }

  const handleEdit = (task) => {
    setEditingId(task.id)
    setTitle(task.title)
    setPriority(task.priority)
  }

  const handleDelete = (id) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
    if (editingId === id) {
      setEditingId(null)
      setTitle('')
      setPriority('Medium')
    }
  }

  const handleToggle = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  const cancelEdit = () => {
    setEditingId(null)
    setTitle('')
    setPriority('Medium')
  }

  return (
    <main className="app-shell">
      <section className="crud-card">
        <header className="header">
          <div>
            <p className="eyebrow">Task board</p>
            <h1>Simple CRUD Process</h1>
          </div>
          <span className="task-count">{tasks.length} total</span>
        </header>

        <form className="task-form" onSubmit={handleSubmit}>
          <label className="input-group">
            <span>Task name</span>
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Add a new task"
            />
          </label>

          <label className="input-group select-group">
            <span>Priority</span>
            <select value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </label>

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              {editingId !== null ? 'Update task' : 'Add task'}
            </button>
            {editingId !== null && (
              <button type="button" className="secondary-btn" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="filter-bar" aria-label="Filter tasks">
          {['all', 'active', 'done'].map((option) => (
            <button
              key={option}
              type="button"
              className={filter === option ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setFilter(option)}
            >
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </button>
          ))}
        </div>

        <ul className="task-list">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <li key={task.id} className={task.done ? 'task-item done' : 'task-item'}>
                <div className="task-main">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => handleToggle(task.id)}
                    aria-label={`Mark ${task.title} as done`}
                  />
                  <div className="task-copy">
                    <h2>{task.title}</h2>
                    <span className={`priority priority-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>

                <div className="task-actions">
                  <button type="button" className="edit-btn" onClick={() => handleEdit(task)}>
                    Edit
                  </button>
                  <button type="button" className="delete-btn" onClick={() => handleDelete(task.id)}>
                    Delete
                  </button>
                </div>
              </li>
            ))
          ) : (
            <li className="empty-state">No tasks in this view.</li>
          )}
        </ul>

        <footer className="status-bar">
          <span>{activeTasks} active tasks</span>
          <span>{tasks.filter((task) => task.done).length} completed</span>
        </footer>
      </section>
    </main>
  )
}

export default App
