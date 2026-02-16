import './App.css'
import Home from './pages/Home'
import Navbar from './components/layout/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />
      <main className="pt-20">
        <Home />
      </main>
    </div>
  )
}

export default App
