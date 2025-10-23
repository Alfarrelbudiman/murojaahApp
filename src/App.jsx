import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MurojaahTracker from "./components/MurojaahTracker"

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <MurojaahTracker/>
    </div>
  )
}

export default App
