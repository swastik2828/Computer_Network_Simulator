import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import ComputerNetworksSimulator from './ComputerNetworksSimulator'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ComputerNetworksSimulator />

    </>
  )
}

export default App
