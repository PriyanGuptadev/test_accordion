import { useState } from 'react'
import Accordion from "./components/Accordion"
import {accordionData} from "./config/accordion_data"
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Accordion accordionData={accordionData}/>
    </>
  )
}

export default App
