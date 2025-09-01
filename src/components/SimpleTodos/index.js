import {Component} from 'react'
import TodoItem from '../TodoItem'
import './index.css'

let nextId = 9 // start IDs after initial 8 todos

class SimpleTodos extends Component {
  state = {
    todosList: [
      {id: 1, title: 'Book the ticket for today evening', completed: false},
      {
        id: 2,
        title: 'Rent the movie for tomorrow movie night',
        completed: false,
      },
      {
        id: 3,
        title: 'Confirm the slot for the yoga session tomorrow morning',
        completed: false,
      },
      {id: 4, title: 'Drop the parcel at Bloomingdale', completed: false},
      {id: 5, title: 'Order fruits on Big Basket', completed: false},
      {id: 6, title: 'Fix the production issue', completed: false},
      {id: 7, title: 'Confirm my slot for Saturday Night', completed: false},
      {id: 8, title: 'Get essentials for Sunday car wash', completed: false},
    ],
    inputValue: '',
  }

  onDeleteTodo = id => {
    const {todosList} = this.state
    this.setState({todosList: todosList.filter(todo => todo.id !== id)})
  }

  onToggleComplete = id => {
    const {todosList} = this.state
    const updatedTodosList = todosList.map(todo =>
      todo.id === id ? {...todo, completed: !todo.completed} : todo,
    )
    this.setState({todosList: updatedTodosList})
  }

  onEditTodo = (id, newTitle) => {
    const {todosList} = this.state
    const updatedTodosList = todosList.map(todo =>
      todo.id === id ? {...todo, title: newTitle} : todo,
    )
    this.setState({todosList: updatedTodosList})
  }

  onChangeInput = event => {
    this.setState({inputValue: event.target.value})
  }

  onAddTodo = () => {
    const {inputValue, todosList} = this.state
    if (!inputValue.trim()) return

    const parts = inputValue.trim().split(' ')
    let count = 1
    let title = inputValue

    const lastPart = parts[parts.length - 1]
    if (!Number.isNaN(Number(lastPart))) {
      count = Number(lastPart)
      title = parts.slice(0, -1).join(' ')
    }

    const newTodos = Array.from({length: count}, () => {
      const todo = {id: nextId, title, completed: false}
      nextId += 1
      return todo
    })

    this.setState({
      todosList: [...todosList, ...newTodos],
      inputValue: '',
    })
  }

  render() {
    const {todosList, inputValue} = this.state

    return (
      <div className="app-container">
        <div className="todo-container">
          <h1 className="heading">Simple Todos</h1>

          <div className="input-section">
            <input
              type="text"
              placeholder="Enter todo (e.g. Buy milk 3)"
              value={inputValue}
              onChange={this.onChangeInput}
              className="todo-input"
            />
            <button
              type="button"
              className="add-button"
              onClick={this.onAddTodo}
            >
              Add
            </button>
          </div>

          <ul className="todo-list">
            {todosList.map(todo => (
              <TodoItem
                key={todo.id}
                todoDetails={todo}
                onDeleteTodo={this.onDeleteTodo}
                onToggleComplete={this.onToggleComplete}
                onEditTodo={this.onEditTodo}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
