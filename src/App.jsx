import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  console.log("mofeed")
  return (
    <>
      <div>
        {count}
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount(count + 1)}>
          count is {count}
        </button>
      </div>
    </>
  )
}

export default App
