import { useEffect } from 'react'
import anime from 'animejs/lib/anime.es.js'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Navigation from './components/Navigation'

function App() {
  useEffect(() => {
    // Initial page load animation
    anime({
      targets: 'body',
      opacity: [0, 1],
      duration: 1000,
      easing: 'easeOutQuad'
    })
    // Ensure scroll position is at top on initial load
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  return (
    <div className="min-h-screen bg-darker">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      
      {/* Animated background particles */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/20 rounded-full animate-pulse-slow"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-secondary/30 rounded-full animate-float"></div>
        <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-accent/10 rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-primary/20 rounded-full animate-float"></div>
      </div>
    </div>
  )
}

export default App
