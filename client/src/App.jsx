import { useEffect } from 'react'
import Lenis from 'lenis'
import './App.css'
import Home from './pages/Home'
import Navbar from './components/layout/Navbar'
import CustomCursor from './components/layout/CustomCursor'
import Footer from './components/layout/Footer'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <CustomCursor />
      <Navbar />
      <main className="pt-20">
        <Home />
      </main>
      <Footer />
    </div>
  )
}

export default App
