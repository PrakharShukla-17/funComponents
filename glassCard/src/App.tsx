import { GlassCard} from './components/GlassCard.tsx'

import './App.css'

function App() {
  

  return (
    <div className="h-screen w-full z-1 relative before:absolute before:inset-0 before:bg-[url('./assets/image.png')] before:bg-no-repeat before:-z-1 before:bg-cover text-white flex justify-center items-center">
      <GlassCard title='Login' descp='welcome, pls login to ur acc' inputText='Username' inputText2='Password'></GlassCard>
    </div>
  )
}

export default App
