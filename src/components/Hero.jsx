import { useEffect, useRef, useState } from 'react'
import anime from 'animejs/lib/anime.es.js'
import { Code, Coffee, Heart, Terminal as TerminalIcon } from 'lucide-react'
import Terminal from './Terminal'

const Hero = () => {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const codeRef = useRef(null)
  const hasTypedRef = useRef(false)
  const [terminalContent, setTerminalContent] = useState('')

  useEffect(() => {
    // Title animation
    anime({
      targets: titleRef.current?.children,
      translateY: [60, 0],
      opacity: [0, 1],
      duration: 1200,
      delay: anime.stagger(100),
      easing: 'easeOutExpo'
    })

    // Subtitle animation
    anime({
      targets: subtitleRef.current,
      translateY: [30, 0],
      opacity: [0, 1],
      duration: 1000,
      delay: 800,
      easing: 'easeOutQuart'
    })

    // Code block animation
    anime({
      targets: codeRef.current,
      scale: [0.8, 1],
      opacity: [0, 1],
      duration: 1000,
      delay: 1200,
      easing: 'easeOutBack'
    })

    // Floating icons animation
    anime({
      targets: '.floating-icon',
      translateY: [-10, 10],
      duration: 3000,
      direction: 'alternate',
      loop: true,
      easing: 'easeInOutSine',
      delay: anime.stagger(300)
    })

    // Typing effect for the terminal content
    const codeText = `const skye = {
  name: "Skye Möller",
  age: 16,
  location: "Berlin 🏳️‍⚧️",
  role: "FISI Azubi",
  passion: ["coding", "servers", "games"],
  currently: "building_cool_stuff()"
}`

    const typeCode = () => {
      if (hasTypedRef.current) return

      hasTypedRef.current = true
      let i = 0
      setTerminalContent('')
      
      const typeWriter = () => {
        if (i < codeText.length) {
          setTerminalContent(codeText.substring(0, i + 1))
          i++
          setTimeout(typeWriter, 30)
        }
      }
      
      setTimeout(typeWriter, 1500)
    }

    typeCode()
  }, [])

  return (
    <section id="hero" ref={heroRef} className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated background */}
      <div className="absolute inset-0 animated-bg opacity-10"></div>
      
      {/* Floating icons */}
      <div className="absolute inset-0 pointer-events-none">
        <Code className="floating-icon absolute top-1/4 left-1/6 text-primary/30" size={32} />
        <TerminalIcon className="floating-icon absolute top-1/3 right-1/6 text-secondary/30" size={28} />
        <Coffee className="floating-icon absolute bottom-1/3 left-1/4 text-accent/30" size={24} />
        <Heart className="floating-icon absolute bottom-1/4 right-1/3 text-pink-400/30" size={26} />
      </div>

      <div className="container mx-auto px-6 text-center z-10">
        <div ref={titleRef} className="mb-8">
          <h1 className="text-6xl md:text-8xl font-black mb-4">
            <span className="block">Hey,</span>
            <span className="block gradient-text">ich bin Skye</span>
          </h1>
        </div>

        <p ref={subtitleRef} className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto">
          16-jährige trans Programmiererin aus Berlin 🏳️‍⚧️<br />
          FISI-Azubi mit Leidenschaft für Bot-Development und Server-Hosting
        </p>

        <div ref={codeRef} className="max-w-2xl mx-auto mb-12">
          <Terminal
            title="about_skye.js"
            readOnlyContent={terminalContent}
            promptUser="skye"
            promptMachine="skyemoeller"
            promptPath="~/projects"
            autoFocusOnMount={false}
            onCommand={(cmd) => {
              console.log('Command executed:', cmd)
              // Hier könntest du Commands wie 'whoami', 'ls', etc. implementieren
              if (cmd === 'whoami') {
                console.log('skye')
              } else if (cmd === 'ls') {
                console.log('about_skye.js  portfolio.jsx  projects/')
              }
            }}
            className="text-left"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-primary/25"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Meine Projekte ansehen
          </a>
          <a 
            href="#contact"
            className="px-8 py-4 glass-effect rounded-full text-white font-semibold hover:scale-105 transition-all duration-300 border-2 border-white/20 hover:border-primary/50"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Let's talk!
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
