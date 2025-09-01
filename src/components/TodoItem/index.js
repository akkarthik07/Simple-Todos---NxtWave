// Write your code here
import './index.css'

const TodoItem = props => {
  // Step 1: Get the data from props
  const {todoDetails, onDeleteTodo} = props
  const {id, title} = todoDetails

  // Step 2: Define the function to call when Delete is clicked
  const handleDelete = () => {
    onDeleteTodo(id) // Tell parent to delete this item using its ID
  }

  return (
    <li className="todo-item">
      <p className="todo-title">{title}</p>
      <button type="button" className="delete-button" onClick={handleDelete}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
