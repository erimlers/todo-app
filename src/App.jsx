import { useState ,useEffect} from 'react'
import './App.css'
import TodoCreate from './components/TodoCreate'
import TodoList from './components/TodoList'

function App() {


const [todos, setTodos] = useState(() => {
  const storedTodos = localStorage.getItem('todos');
  return storedTodos ? JSON.parse(storedTodos) : []; 
});


useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos));
}, [todos]);

const createTodo = (newTodo) =>{
  setTodos([...todos,newTodo])
}
const deleteTodo = (id) =>{
  setTodos(todos.filter((todo) => todo.id !== id))
}
 const updateTodo = (newTodo) =>{
  const updatedTodos = todos.map((todo) => {
    if(todo.id === newTodo.id){
      return newTodo;
    }
      return todo;
  })
  setTodos([...updatedTodos])
}
console.log(todos)
  return (
    <div className="App">
      <div className="main">
        <TodoCreate onCreateTodo={createTodo}/>
        <TodoList todos={todos} onDeleteTodo={deleteTodo} onUpdateTodo={updateTodo} />
      </div>
    </div>
  )
}

export default App
