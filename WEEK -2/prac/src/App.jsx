import { useState } from 'react'
import wheater from './wheater'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <wheater temp={10}/>
    </>
  )
}

export default App
