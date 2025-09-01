import {Component} from 'react'
import './index.css'

class TodoItem extends Component {
  state = (() => {
    const {todoDetails} = this.props
    return {
      isEditing: false,
      editValue: todoDetails.title,
    }
  })()

  handleDelete = () => {
    const {onDeleteTodo, todoDetails} = this.props
    const {id} = todoDetails
    onDeleteTodo(id)
  }

  handleToggle = () => {
    const {onToggleComplete, todoDetails} = this.props
    const {id} = todoDetails
    onToggleComplete(id)
  }

  handleEditSave = () => {
    const {isEditing, editValue} = this.state
    const {onEditTodo, todoDetails} = this.props
    const {id} = todoDetails

    if (isEditing) {
      onEditTodo(id, editValue)
    }
    this.setState({isEditing: !isEditing})
  }

  handleChange = event => {
    this.setState({editValue: event.target.value})
  }

  render() {
    const {todoDetails} = this.props
    const {id, title, completed} = todoDetails
    const {isEditing, editValue} = this.state

    return (
      <li className="todo-item">
        <input
          type="checkbox"
          checked={completed}
          onChange={this.handleToggle}
          className="todo-checkbox"
        />
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={this.handleChange}
            className="edit-input"
          />
        ) : (
          <p className={`todo-title ${completed ? 'completed' : ''}`}>
            {title}
          </p>
        )}
        <button
          type="button"
          className="edit-button"
          onClick={this.handleEditSave}
        >
          {isEditing ? 'Save' : 'Edit'}
        </button>
        <button
          type="button"
          className="delete-button"
          onClick={this.handleDelete}
        >
          Delete
        </button>
      </li>
    )
  }
}

export default TodoItem
