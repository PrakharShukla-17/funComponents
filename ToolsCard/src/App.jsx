
import './App.css'
import { ToolCard } from './components/ToolCard';

function App() {
  

  return (
    <>
      <DarkModeToggle></DarkModeToggle>
      
    </>
  )
}


function DarkModeToggle(){
  return (
    <button onClick={()=>{
      document.querySelector('html').classList.toggle('dark');
    }} className='bg-green-300 w-24 h-8 cursor-pointer rounded-xl m-4   '>
        DarkMode
    </button>
  )
}

export default App
