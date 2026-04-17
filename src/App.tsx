import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import CustomButton from './components/ui/Button'
import MessageBox from './components/ui/MessageBox'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="main-page" id='center'>
        <h1 >Hello World</h1>
        <CustomButton >Submit</CustomButton>
        <MessageBox
          title="Bilgi"
          message="Tıkla bakalım"
          onClick={() => alert("Tıklandı")}
          style={{ backgroundColor: "black" }}
        />
      </div>



    </>
  )
}

export default App
