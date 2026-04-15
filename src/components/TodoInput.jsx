import { useState } from 'react'

function TodoInput({ onAddTodo }) {
  const [input, setInput] = useState('')

  const handleAddTodo = () => {
    if (input.trim() === '') {
      alert('Please enter a task')
      return
    }
    onAddTodo(input)
    setInput('')
  }

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleAddTodo()
    }
  }

  return (
    <div className="todo-input-container">
      <input
        type="text"
        className="todo-input"
        placeholder="Add a new task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <button className="add-btn" onClick={handleAddTodo}>
        Add Task
      </button>
    </div>
  )
}

export default TodoInput
