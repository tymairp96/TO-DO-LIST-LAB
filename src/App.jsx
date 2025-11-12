import React, { useReducer } from "react"
import { todosReducer, initialTodos, ADD_TODO, DELETE_TODO, TOGGLE_TODO, EDIT_TODO } from "./todoReducer"
import AddTodoForm from "./AddTodoForm"
import TodoItem from "./TodoItem"


function App() {
  const [todos, dispatch] = useReducer(todosReducer, initialTodos)

  function handleAdd(title) {
    dispatch({ type: ADD_TODO, title })
  }

  function handleDelete(id) {
    dispatch({ type: DELETE_TODO, id })
  }

 

  function handleEdit(id, newTitle) {
    dispatch({ type: EDIT_TODO, id, newTitle })
  }

  return (
    <div style={{ maxWidth: "400px", margin: "auto", textAlign: "center" }}>
      <h1>Todo List</h1>
      <AddTodoForm onAdd={handleAdd} />
      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map(todo => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            onDelete={handleDelete} 
            onEdit={handleEdit}
            
          />
        ))}
      </ul>
    </div>
  )
}

export default App
