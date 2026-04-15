import TodoItem from './TodoItem'

function TodoList({ todos, onDelete, onToggle, onUpdate, filter }) {
  const getFilteredTodos = () => {
    switch (filter) {
      case 'completed':
        return todos.filter((todo) => todo.completed)
      case 'pending':
        return todos.filter((todo) => !todo.completed)
      default:
        return todos
    }
  }

  const filteredTodos = getFilteredTodos()

  if (filteredTodos.length === 0) {
    return (
      <div className="empty-state">
        <p>
          {todos.length === 0
            ? 'No tasks yet. Add one to get started!'
            : `No ${filter} tasks`}
        </p>
      </div>
    )
  }

  return (
    <div className="todo-list">
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  )
}

export default TodoList
