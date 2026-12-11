import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { IngatlanProvider } from './context/IngatlanContext'
import Ingatlanok from './components/Ingatlanok'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <IngatlanProvider>
          <Ingatlanok/>
      </IngatlanProvider>
    </>
  )
}

export default App
