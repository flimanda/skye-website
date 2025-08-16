import { useEffect, useRef } from 'react'
import anime from 'animejs/lib/anime.es.js'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Server, Bot, Gamepad2, Coffee, Zap, Users } from 'lucide-react'

const Projects = () => {
  const projectsRef = useRef(null)
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  })

  useEffect(() => {
    if (inView) {
      // Animate project cards
      anime({
        targets: '.project-card',
        translateY: [100, 0],
        opacity: [0, 1],
        duration: 1200,
        delay: anime.stagger(200),
        easing: 'easeOutExpo'
      })

      // Animate project icons
      anime({
        targets: '.project-icon',
        scale: [0, 1],
        rotate: [360, 0],
        duration: 1000,
        delay: anime.stagger(150, {from: 'center'}),
        easing: 'easeOutElastic'
      })
    }
  }, [inView])

  const projects = [
    {
      title: 'Flimando.com',
      subtitle: 'Bot & Game-Server Hosting Platform',
      description: 'Unser Hauptgeschäft - Professionelles Bot und Game-Server Hosting mit Pterodactyl Panel. Eine vollständige Hosting-Lösung für Gaming-Communities.',
      tech: ['Pterodactyl', 'Linux', 'Docker', 'Node.js', 'PostgreSQL'],
      icon: <Server className="project-icon" size={40} />,
      link: 'https://flimando.com',
      github: null,
      color: 'from-pink-600 to-rose-600',
      tags: ['Business', 'Hosting', 'Production']
    },
    {
      title: 'mando.cat',
      subtitle: 'NyanCat Reimagined',
      description: 'Meine persönliche Interpretation des klassischen NyanCat mit coolen Minigames. Retro-Gaming meets moderne Webtechnologien - Nyan! 🐱',
      tech: ['React', 'JavaScript', 'CSS3', 'Canvas API'],
      icon: <Coffee className="project-icon" size={40} />,
      link: 'https://mando.cat',
      github: null,
      color: 'from-pink-600 to-purple-600',
      tags: ['Fun', 'Gaming', 'Creative']
    },
    {
      title: 'Helldivers Stratagem Launcher',
      subtitle: 'Ultimate Helldivers Experience',
      description: 'Erlebe die ultimative Helldivers-Erfahrung mit speziellen Versionen: Darcci\'s minimalistischer Trainer und Flimanda\'s Personal Hellpad Simulator.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      icon: <Gamepad2 className="project-icon" size={40} />,
      link: 'https://helldivers.mando.cat',
      github: null,
      color: 'from-orange-600 to-red-600',
      tags: ['Gaming', 'Trainer', 'Community']
    },
    {
      title: 'Discord Community Bot',
      subtitle: 'Vielseitiger Community Manager',
      description: 'Ein mächtiger Discord Bot für die Flimando Community mit Unix-Befehlen, Ticket-System, Counter-Minigame und vollständigem Levelsystem.',
      tech: ['Discord.js', 'Node.js', 'SQLite', 'JavaScript'],
      icon: <Bot className="project-icon" size={40} />,
      link: null,
      github: 'https://github.com/Flimando/discord-community-bot',
      color: 'from-purple-600 to-pink-600',
      tags: ['Bot', 'Community', 'Discord']
    },
    {
      title: 'Mando Plugin',
      subtitle: 'Minecraft Hub Management',
      description: 'Ein professionelles Java Plugin für Minecraft 1.20.1 Paper Server mit Flight-System, Leaderboard und Hub-Management Features.',
      tech: ['Java', 'Spigot API', 'MySQL', 'YAML'],
      icon: <Zap className="project-icon" size={40} />,
      link: null,
      github: 'https://github.com/Flimando/mando-plugin',
      color: 'from-pink-500 to-purple-600',
      tags: ['Minecraft', 'Java', 'Plugin']
    },
    {
      title: 'Kommende Projekte',
      subtitle: 'Was als nächstes kommt...',
      description: 'Neue Ideen brodeln bereits! Von erweiterten Bot-Features bis hin zu innovativen Gaming-Tools - stay tuned für mehr epische Projekte!',
      tech: ['???', 'Innovation', 'Creativity'],
      icon: <Users className="project-icon" size={40} />,
      link: null,
      github: null,
      color: 'from-gray-600 to-slate-600',
      tags: ['Coming Soon', 'Mystery', 'Exciting'],
      upcoming: true
    }
  ]

  return (
    <section id="projects" ref={ref} className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-6">
            Meine Projekte
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Von Game-Server Hosting bis hin zu Discord Bots - hier ist eine Auswahl 
            meiner liebsten Projekte und digitalen Spielplätze.
          </p>
        </div>

        <div ref={projectsRef} className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`project-card glass-effect p-8 rounded-2xl group hover:scale-[1.02] transition-all duration-500 ${
                project.upcoming ? 'border-2 border-dashed border-white/20' : ''
              }`}
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-6">
                <div className={`w-20 h-20 bg-gradient-to-r ${project.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  {project.icon}
                </div>
                <div className="flex space-x-3">
                  {project.link && (
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 glass-effect rounded-full hover:scale-110 transition-all duration-300 hover:bg-primary/20"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                  {project.github && (
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 glass-effect rounded-full hover:scale-110 transition-all duration-300 hover:bg-primary/20"
                    >
                      <Github size={20} />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-primary font-semibold mb-4">
                  {project.subtitle}
                </p>
                <p className="text-white/70 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, tagIndex) => (
                  <span 
                    key={tagIndex}
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      project.upcoming 
                        ? 'bg-gray-600/30 text-gray-300' 
                        : 'bg-primary/20 text-primary'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="border-t border-white/10 pt-6">
                <p className="text-white/50 text-sm mb-3">Tech Stack:</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="px-3 py-1 bg-dark/50 text-white/80 text-sm rounded-full border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.upcoming && (
                <div className="mt-6 p-4 bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-lg border border-purple-500/30">
                  <p className="text-center text-white/80 font-semibold">
                    🚧 In Entwicklung - Große Dinge kommen bald! 🚧
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="glass-effect p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold gradient-text mb-4">
              Interested in collaboration?
            </h3>
            <p className="text-white/70 mb-6">
              Ich bin immer offen für neue Projekte und spannende Herausforderungen. 
              Lass uns gemeinsam etwas Großartiges erschaffen!
            </p>
            <a 
              href="#contact"
              className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-primary/25"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Let's build something epic! 🚀
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
