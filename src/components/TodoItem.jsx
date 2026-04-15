import { useState } from 'react'

function TodoItem({ todo, onDelete, onToggle, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.text)

  const handleSaveEdit = () => {
    if (editValue.trim() === '') {
      alert('Task cannot be empty')
      return
    }
    onUpdate(todo.id, editValue)
    setIsEditing(false)
  }

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSaveEdit()
    }
    if (event.key === 'Escape') {
      setIsEditing(false)
    }
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-left">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        {isEditing ? (
          <input
            type="text"
            className="edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyPress={handleKeyPress}
            autoFocus
          />
        ) : (
          <span className="todo-text">{todo.text}</span>
        )}
      </div>
      <div className="todo-actions">
        {isEditing ? (
          <>
            <button className="save-btn" onClick={handleSaveEdit}>
              Save
            </button>
            <button
              className="cancel-btn"
              onClick={() => {
                setIsEditing(false)
                setEditValue(todo.text)
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              className="edit-btn"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button className="delete-btn" onClick={() => onDelete(todo.id)}>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TodoItem
