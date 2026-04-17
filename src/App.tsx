import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import CustomButton from './components/ui/Button'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="main-page" id='center'>
      <h1 >Hello World</h1>
      <CustomButton >Submit</CustomButton>
    </div>
       
  

    </>
  )
}

export default App
