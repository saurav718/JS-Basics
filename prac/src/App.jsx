import { useState } from 'react'

import './App.css'

function App() {
  const [todos,setTodos] = useState([])
  const[inputValue,setInputValue] = useState('')

  const handelSubmit = (e) =>{
    e.preventDefault()

    if(inputValue.trim() ){
      setTodos([...todos,inputValue])
      setInputValue('')
    }

  }

  const handelChange = (e) =>{
    setInputValue(e.target.value)
  }

  return<>
  <h1>Todo list</h1>

  <form onSubmit={handelSubmit}>
    <input 
    type="text" 
    value={inputValue}
    onChange={handelChange}
    placeholder='Enter Todos' />

    <button type='submit'>Add todos</button>

  </form>


  <h1>Todos :</h1>
  <div>
    {todos.map((todo) =>(
      <li key={Math.random()}>{todo}</li>
    ))}
  </div>
  </>
}

export default App
