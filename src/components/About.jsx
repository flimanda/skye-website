import { useEffect, useRef, useState } from 'react'
import anime from 'animejs/lib/anime.es.js'
import { useInView } from 'react-intersection-observer'
import { MapPin, Briefcase, Code2, Server, Gamepad2, Heart } from 'lucide-react'
import Terminal from './Terminal'

const About = () => {
  const skillsRef = useRef(null)
  const cardsRef = useRef(null)
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  const [isClosed, setIsClosed] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    if (inView) {
      // Animate skill bars
      anime({
        targets: '.skill-bar',
        width: (el) => el.dataset.skill + '%',
        duration: 1500,
        delay: anime.stagger(200),
        easing: 'easeOutQuart'
      })

      // Animate cards
      anime({
        targets: '.info-card',
        translateY: [60, 0],
        opacity: [0, 1],
        duration: 1000,
        delay: anime.stagger(150),
        easing: 'easeOutExpo'
      })

      // Animate icons
      anime({
        targets: '.skill-icon',
        scale: [0, 1],
        rotate: [180, 0],
        duration: 800,
        delay: anime.stagger(100, {from: 'center'}),
        easing: 'easeOutBack'
      })
    }
  }, [inView])

  const skills = [
    { name: 'JavaScript/Node.js', level: 85, icon: '🚀' },
    { name: 'Python', level: 80, icon: '🐍' },
    { name: 'Java (Minecraft Plugins)', level: 75, icon: '☕' },
    { name: 'React/Frontend', level: 82, icon: '⚛️' },
    { name: 'Discord.js Bots', level: 90, icon: '🤖' },
    { name: 'Server Administration', level: 88, icon: '🖥️' },
    { name: 'Pterodactyl Panel', level: 85, icon: '🦕' },
    { name: 'Linux/Unix', level: 78, icon: '🐧' }
  ]

  const infoCards = [
    {
      icon: <MapPin className="skill-icon" size={32} />,
      title: 'Standort',
      content: 'Berlin, Deutschland 🇩🇪',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: <Briefcase className="skill-icon" size={32} />,
      title: 'Ausbildung',
      content: 'FISI (Fachinformatiker Systemintegration)',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Code2 className="skill-icon" size={32} />,
      title: 'Hauptfokus',
      content: 'Bot Development & Server Hosting',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Server className="skill-icon" size={32} />,
      title: 'Business',
      content: 'flimando.com - Game Server Hosting',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: <Gamepad2 className="skill-icon" size={32} />,
      title: 'Gaming',
      content: 'Helldivers, Minecraft & mehr',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: <Heart className="skill-icon" size={32} />,
      title: 'Pronomen',
      content: 'sie/ihr 🏳️‍⚧️',
      color: 'from-pink-500 to-rose-500'
    }
  ]

  return (
    <section id="about" ref={ref} className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-6">
            Über mich
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Eine junge Programmiererin mit großen Träumen und der Leidenschaft, 
            digitale Welten zu erschaffen und Communities zu verbinden.
          </p>
        </div>

        {/* Info Cards Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {infoCards.map((card, index) => (
            <div 
              key={index}
              className="info-card glass-effect p-6 rounded-xl group hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${card.color} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {card.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                {card.title}
              </h3>
              <p className="text-white/70">
                {card.content}
              </p>
            </div>
          ))}
        </div>

        {/* Skills Section */}
        <div className="glass-effect p-8 rounded-2xl">
          <h3 className="text-3xl font-bold text-center mb-12 gradient-text">
            Meine Skills & Technologien
          </h3>
          
          <div ref={skillsRef} className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="group">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{skill.icon}</span>
                    <span className="font-semibold text-white">{skill.name}</span>
                  </div>
                  <span className="text-primary font-bold">{skill.level}%</span>
                </div>
                <div className="h-3 bg-dark/50 rounded-full overflow-hidden">
                  <div 
                    className="skill-bar h-full bg-gradient-to-r from-primary to-secondary rounded-full w-0 group-hover:animate-pulse transition-all duration-300"
                    data-skill={skill.level}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Terminal
              title="motivation.txt"
              readOnlyContent={`# Meine Mission:
Ich liebe es, komplexe Probleme zu lösen und Communities
zu verbinden. Jeder Bot, jeder Server und jede Zeile Code
bringt mich näher zu meinem Ziel: 
Die digitale Welt ein bisschen besser zu machen! 🚀`}
              promptUser="skye"
              promptMachine="skyemoeller"
              promptPath="~/about"
              autoFocusOnMount={false}
              onCommand={(cmd) => {
                console.log('About command:', cmd)
                // Commands für About-Sektion
                if (cmd === 'skills') {
                  console.log('JavaScript/Node.js, Python, Java, React, Discord.js...')
                } else if (cmd === 'location') {
                  console.log('Berlin, Deutschland 🇩🇪')
                }
              }}
              className="max-w-2xl mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
