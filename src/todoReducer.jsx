
export const ADD_TODO = "add/todo";
export const DELETE_TODO = "delete/todo";
export const TOGGLE_TODO = "toggle/todo";
export const EDIT_TODO = "edit/todo";

export const initialTodos = [
  { id: 1, title: "Clean Room", completed: true },
  { id: 2, title: "Make up your bed", completed: false },
  { id: 3, title: "Feed Dog", completed: false },
];


export function todosReducer(todos, action) {
    if (action.type === ADD_TODO) {
      const newTodo = { id: Date.now(), title: action.title, completed: false };
      return [newTodo, ...todos];
    }
  
    else if (action.type === DELETE_TODO) {
      return todos.filter((t) => t.id !== action.id);
    }
  
    else if (action.type === TOGGLE_TODO) {
      return todos.map((t) => {
        if (t.id === action.id) {
          return { ...t, completed: !t.completed };
        }
        return t;
      });
    }
  
    else if (action.type === EDIT_TODO) {
      return todos.map((t) => {
        if (t.id === action.id) {
          return { ...t, title: action.newTitle };
        }
        return t;
      });
    }
  
    else {
      return todos;
    }
  }
  
