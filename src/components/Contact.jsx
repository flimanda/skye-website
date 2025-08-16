import { useEffect, useRef, useState } from 'react'
import anime from 'animejs/lib/anime.es.js'
import { useInView } from 'react-intersection-observer'
import { Mail, Github, ExternalLink, MapPin, Clock, Heart, MessageCircle, Shield, Download } from 'lucide-react'
import Terminal from './Terminal'

const Contact = () => {
  const contactRef = useRef(null)
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  const [isClosed, setIsClosed] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showPgpModal, setShowPgpModal] = useState(false)

  useEffect(() => {
    if (inView) {
      // Animate contact cards
      anime({
        targets: '.contact-card',
        translateY: [60, 0],
        opacity: [0, 1],
        duration: 1000,
        delay: anime.stagger(150),
        easing: 'easeOutExpo'
      })

      // Animate social links
      anime({
        targets: '.social-link',
        scale: [0, 1],
        duration: 800,
        delay: anime.stagger(100),
        easing: 'easeOutBack'
      })

      // Pulse animation for the main CTA
      anime({
        targets: '.main-cta',
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 1200,
        easing: 'easeOutElastic'
      })
    }
  }, [inView])

  const contactMethods = [
    {
      icon: <Mail size={32} />,
      title: 'E-Mail',
      content: 'mail@skyemoeller.dev',
      description: 'Für allgemeine Anfragen',
      link: 'mailto:mail@skyemoeller.dev',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: <Shield size={32} />,
      title: 'PGP Key',
      content: '43BD254F...68E9CC67',
      description: 'Für verschlüsselte Kommunikation 🔐',
      link: null,
      color: 'from-emerald-500 to-green-600',
      isPgp: true
    },
    {
      icon: <Github size={32} />,
      title: 'GitHub',
      content: '@justskyelar',
      description: 'Check out meine Open Source Projekte',
      link: 'https://github.com/justskyelar',
      color: 'from-gray-600 to-gray-800'
    },
    {
      icon: <MapPin size={32} />,
      title: 'Location',
      content: 'Berlin, Deutschland',
      description: 'Hauptstadt vibes 🇩🇪',
      link: null,
      color: 'from-pink-400 to-purple-500'
    }
  ]

  const quickFacts = [
    { icon: <Clock size={20} />, text: 'Meist online: Abends & Wochenenden' },
    { icon: <Heart size={20} />, text: 'Antworte schnell auf interessante Projekte' },
    { icon: <MessageCircle size={20} />, text: 'Bevorzuge E-Mail für erste Kontakte' }
  ]

  return (
    <section id="contact" ref={ref} className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-6">
            Let's Connect!
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Hast du eine coole Idee? Ein spannendes Projekt? Oder einfach Lust auf einen 
            Tech-Talk? Ich freue mich immer über neue Kontakte und Herausforderungen!
          </p>
        </div>

        {/* Main CTA */}
        <div className="main-cta text-center mb-16">
          <div className="glass-effect p-8 rounded-2xl max-w-2xl mx-auto mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail size={40} />
            </div>
            <h3 className="text-3xl font-bold mb-4">Ready to build something epic?</h3>
            <p className="text-white/70 mb-6">
              Egal ob Bot-Development, Server-Setup oder ein komplett neues Projekt - 
              schreib mir einfach eine Mail!
            </p>
            <a 
              href="mailto:mail@skyemoeller.dev"
              className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-primary/25"
            >
              mail@skyemoeller.dev
            </a>
          </div>

          {/* Quick Facts */}
          <div className="flex flex-wrap justify-center gap-4">
            {quickFacts.map((fact, index) => (
              <div key={index} className="contact-card flex items-center space-x-2 glass-effect px-4 py-2 rounded-full">
                <span className="text-primary">{fact.icon}</span>
                <span className="text-sm text-white/80">{fact.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Methods Grid */}
        <div ref={contactRef} className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <div key={index} className="contact-card group">
              {method.isPgp ? (
                <div 
                  onClick={() => setShowPgpModal(true)}
                  className="block glass-effect p-6 rounded-xl hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  <ContactMethodContent method={method} />
                </div>
              ) : method.link ? (
                <a 
                  href={method.link}
                  target={method.link.startsWith('mailto:') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className="block glass-effect p-6 rounded-xl hover:scale-105 transition-all duration-300"
                >
                  <ContactMethodContent method={method} />
                </a>
              ) : (
                <div className="glass-effect p-6 rounded-xl">
                  <ContactMethodContent method={method} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-8 gradient-text">
            Oder folge mir online
          </h3>
          <div className="flex justify-center space-x-6">
            <a 
              href="https://github.com/justskyelar"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link w-16 h-16 glass-effect rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 hover:bg-primary/20"
            >
              <Github size={28} />
            </a>
            <a 
              href="https://flimando.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link w-16 h-16 glass-effect rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 hover:bg-primary/20"
            >
              <ExternalLink size={28} />
            </a>
            <a 
              href="mailto:mail@skyemoeller.dev"
              className="social-link w-16 h-16 glass-effect rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 hover:bg-primary/20"
            >
              <Mail size={28} />
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-white/10 text-center">
          <Terminal
            title="portfolio_message.js"
            readOnlyContent={`// Thanks for checking out my portfolio! 
const message = "Let's create something amazing together!";
console.log(message); // 🚀`}
            promptUser="visitor"
            promptMachine="skyemoeller"
            promptPath="~/contact"
            autoFocusOnMount={false}
            onCommand={(cmd) => {
              console.log('Contact command:', cmd)
              if (cmd === 'contact') {
                console.log('mail@skyemoeller.dev')
              } else if (cmd === 'social') {
                console.log('GitHub: @justskyelar | Website: skyemoeller.dev')
              } else if (cmd === 'pgp') {
                setShowPgpModal(true)
              }
            }}
            className="max-w-lg mx-auto mb-6"
          />
          <p className="text-white/50 text-sm">
            Made with ❤️ by Skye Möller • Berlin 2024 • Powered by React & Anime.js
          </p>
          <div className="mt-4 flex justify-center items-center space-x-2 text-xs text-white/40">
            <span>🏳️‍⚧️</span>
            <span>Trans Rights are Human Rights</span>
            <span>🏳️‍⚧️</span>
          </div>
        </div>

        {/* PGP Modal */}
        {showPgpModal && (
          <PgpModal onClose={() => setShowPgpModal(false)} />
        )}
      </div>
    </section>
  )
}

const ContactMethodContent = ({ method }) => (
  <>
    <div className={`w-16 h-16 bg-gradient-to-r ${method.color} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
      {method.icon}
    </div>
    <h3 className="text-xl font-semibold mb-2 text-white">
      {method.title}
    </h3>
    <p className="text-primary font-medium mb-2">
      {method.content}
    </p>
    <p className="text-white/60 text-sm">
      {method.description}
    </p>
  </>
)

const PgpModal = ({ onClose }) => {
  const [copied, setCopied] = useState(false)
  
  const pgpKey = `-----BEGIN PGP PUBLIC KEY BLOCK-----
Comment: Benutzer-ID:	Skye Möller <flimando@skyemoeller.dev>
Comment: alias:	Skye Möller <mail@skyemoeller.dev>
Comment: alias:	Skye Möller <skye@skyemoeller.dev>
Comment: alias:	Skye Möller <anfragen@skyemoeller.dev>
Comment: Gültig seit:	15.08.2025 14:24
Comment: Typ:	255-bit EdDSA (geheimer Schlüssel verfügbar)
Comment: Fingerabdruck:	43BD254F00E396222301C27F4BAA9D1E68E9CC67

mDMEaJ8nERYJKwYBBAHaRw8BAQdAuz1zBYZd7rWPWBdVy4rDOojfWi+DEiZ3ocf/
1S+ZVRO0I1NreWUgTcO2bGxlciA8bWFpbEBza3llbW9lbGxlci5kZXY+iJMEExYK
ADsWIQRDvSVPAOOWIiMBwn9Lqp0eaOnMZwUCaJ8nEQIbIwULCQgHAgIiAgYVCgkI
CwIEFgIDAQIeBwIXgAAKCRBLqp0eaOnMZ+yrAP9hNk6anjUgtlCye4ieZe6yJHiT
Pe7BGHZZyM/fsKAW9QD+JkcMADnUh2w+8RC534nBGi62M/X/75mIElX0I3sbMga0
I1NreWUgTcO2bGxlciA8c2t5ZUBza3llbW9lbGxlci5kZXY+iJMEExYKADsWIQRD
vSVPAOOWIiMBwn9Lqp0eaOnMZwUCaJ8nzAIbIwULCQgHAgIiAgYVCgkICwIEFgID
AQIeBwIXgAAKCRBLqp0eaOnMZ1N6AQCMKa2DgYKK0XxpIywst7nVkszX0Qvkm4Vi
569tD1lUswEA+SYkQIqgFkrdI/8fSIiaR5XfYS14H2tAL5ZJIByGywG0J1NreWUg
TcO2bGxlciA8YW5mcmFnZW5Ac2t5ZW1vZWxsZXIuZGV2PoiTBBMWCgA7FiEEQ70l
TwDjliIjAcJ/S6qdHmjpzGcFAmifJ9cCGyMFCwkIBwICIgIGFQoJCAsCBBYCAwEC
HgcCF4AACgkQS6qdHmjpzGfauQEA9L/7Mdu1eEUoJASv3LmQe3Y79lmlrNsO6fw8
CSjMIzQA/2/8Py1B+wP7qWA2gIf2JVvieKzsQVeGtkM3ZKneqk0GtCdTa3llIE3D
tmxsZXIgPHNlY3VyaXR5QHNreWVtb2VsbGVyLmRldj6IkwQTFgoAOxYhBEO9JU8A
45YiIwHCf0uqnR5o6cxnBQJonyfdAhsjBQsJCAcCAiICBhUKCQgLAgQWAgMBAh4H
AheAAAoJEEuqnR5o6cxnahgBAMUIZ8+TQuj2gUl8mD36O1QV3qTTUYrYcWYYi6Fr
qm/wAP99cKQh0XslJuADlReP60nCk0BwaAEVm7ieiUQmFPhLALQkU2t5ZSBNw7Zs
bGVyIDxsb2dpbkBza3llbW9lbGxlci5kZXY+iJMEExYKADsWIQRDvSVPAOOWIiMB
wn9Lqp0eaOnMZwUCaJ8n4wIbIwULCQgHAgIiAgYVCgkICwIEFgIDAQIeBwIXgAAK
CRBLqp0eaOnMZ6ZnAP4yCyo7ia6LQYez5AlxAHyNlkJRTUgwGEprf2b/qNJdZQD/
cXcpURMYWVDvp8+KX5Vn2gOJkH2yh4VjvuoHntOQ5g+0I1NreWUgTcO2bGxlciA8
c3BhbUBza3llbW9lbGxlci5kZXY+iJMEExYKADsWIQRDvSVPAOOWIiMBwn9Lqp0e
aOnMZwUCaJ8n6gIbIwULCQgHAgIiAgYVCgkICwIEFgIDAQIeBwIXgAAKCRBLqp0e
aOnMZxuJAP4t1NyY7EovDL8ZQkiA1LwlpZQoBubxlEZrJ6lov5DtHgEAh/RbUF3J
E352rg+aeQV0p2VSEdFmb2q79A2LvuIryQe0JlNreWUgTcO2bGxlciA8Y29udGFj
dEBza3llbW9lbGxlci5kZXY+iJMEExYKADsWIQRDvSVPAOOWIiMBwn9Lqp0eaOnM
ZwUCaJ8n9AIbIwULCQgHAgIiAgYVCgkICwIEFgIDAQIeBwIXgAAKCRBLqp0eaOnM
Z8fuAQDfeNdrOBGszbFs9VKqb1zj8JorcIxdMtdhOxaDrh+FuQEAguZztrUah4ZM
7RxwsxOGMLpyKV4haE5GRZdPiFJzEQ20JlNreWUgTcO2bGxlciA8a29udGFrdEBz
a3llbW9lbGxlci5kZXY+iJMEExYKADsWIQRDvSVPAOOWIiMBwn9Lqp0eaOnMZwUC
aJ8n/AIbIwULCQgHAgIiAgYVCgkICwIEFgIDAQIeBwIXgAAKCRBLqp0eaOnMZ3lQ
AP405q1RqC+uypBlpxcPxJ/h4zoHpgbetm6xTGnXDjX3HgD/Y693BxM4D89xEHKg
T+YmROxwvcuvrLhi0rjGD3A0BAe0J1NreWUgTcO2bGxlciA8ZmxpbWFuZGFAc2t5
ZW1vZWxsZXIuZGV2PoiTBBMWCgA7FiEEQ70lTwDjliIjAcJ/S6qdHmjpzGcFAmif
KAMCGyMFCwkIBwICIgIGFQoJCAsCBBYCAwECHgcCF4AACgkQS6qdHmjpzGe33wD/
UdNr6xx8mmADd5SONSBStIH09upip8jOUojxd5l04esBAJ/rvlzYdWbL4Xmy8X9P
WYNpm7oWMevkvACKoaVY6moKtCZTa3llIE3DtmxsZXIgPGZsaW1hbmRAc2t5ZW1v
ZWxsZXIuZGV2PoiTBBMWCgA7FiEEQ70lTwDjliIjAcJ/S6qdHmjpzGcFAmifKAkC
GyMFCwkIBwICIgIGFQoJCAsCBBYCAwECHgcCF4AACgkQS6qdHmjpzGft1QD/fgU3
lnmQzI6sP+Gwje3AWL9SZFJGUT8dl+nHtocL75ABALct7H9t3SaXqPQZY1u2dArx
uCS6cbOUfXbTC8oOBiwEtCdTa3llIE3DtmxsZXIgPGZsaW1hbmRvQHNreWVtb2Vs
bGVyLmRldj6IkwQTFgoAOxYhBEO9JU8A45YiIwHCf0uqnR5o6cxnBQJonygaAhsj
BQsJCAcCAiICBhUKCQgLAgQWAgMBAh4HAheAAAoJEEuqnR5o6cxngo4BAIg9WrAV
FUTaZ9oJ8PyX06flyPeWsZJsJaigqOhNQ+kaAP9GfLd30nXFVuCLn4rJ2owIAZ2V
RPV4BUj6cnOTCzTlDLg4BGifJxESCisGAQQBl1UBBQEBB0CGiAwLtozDz6R8JZyo
hdxhTNJyX696otSlqUDwyWk8bwMBCAeIeAQYFgoAIBYhBEO9JU8A45YiIwHCf0uq
nR5o6cxnBQJonycRAhsMAAoJEEuqnR5o6cxnEkQA/j4eQ3SWerV3KfvE+wyhdKfc
Ycx95J24wAVSuGAeXac9AQCAUu8UOW+xl8qH7ikI9EFdk+/ZVzSlA4XSUq+XIXRa
DA==
=WZv/
-----END PGP PUBLIC KEY BLOCK-----`

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(pgpKey)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }

  const downloadKey = () => {
    const blob = new Blob([pgpKey], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'skye-pgp-public-key.asc'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="glass-effect bg-gray-900/95 border border-white/20 rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center">
              <Shield size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">PGP Public Key</h3>
              <p className="text-white/70">Für verschlüsselte Kommunikation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-red-500 rounded-full hover:bg-red-600 transition-colors flex items-center justify-center"
          >
            <ExternalLink size={16} className="rotate-45" />
          </button>
        </div>

        {/* Key Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="glass-effect p-4 rounded-lg">
            <h4 className="font-semibold text-primary mb-2">📋 Key Information</h4>
            <div className="space-y-2 text-sm">
              <div><span className="text-white/60">Fingerprint:</span> <br/><span className="font-mono text-green-400">43BD 254F 00E3 9622 2301 C27F 4BAA 9D1E 68E9 CC67</span></div>
              <div><span className="text-white/60">Key Type:</span> <span className="text-white">255-bit EdDSA (Ed25519)</span></div>
              <div><span className="text-white/60">Created:</span> <span className="text-white">15.08.2025</span></div>
              <div><span className="text-white/60">Usage:</span> <span className="text-white">Sign, Encrypt, Certify, SSH Auth</span></div>
            </div>
          </div>

          <div className="glass-effect p-4 rounded-lg">
            <h4 className="font-semibold text-primary mb-2">💡 How to Use</h4>
            <div className="space-y-2 text-sm text-white/80">
              <div>1. Download or copy the key below</div>
              <div>2. Import: <code className="bg-black/30 px-1 rounded">gpg --import key.asc</code></div>
              <div>3. Encrypt: <code className="bg-black/30 px-1 rounded">gpg -e -r skye@example.com file.txt</code></div>
              <div>4. Send encrypted message to any of my emails! 📧</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4 mb-4">
          <button
            onClick={copyToClipboard}
            className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg transition-colors"
          >
            <MessageCircle size={16} />
            <span>{copied ? 'Copied! ✅' : 'Copy Key'}</span>
          </button>
          <button
            onClick={downloadKey}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
          >
            <Download size={16} />
            <span>Download .asc</span>
          </button>
        </div>

        {/* Key Content */}
        <div className="bg-black/50 rounded-lg p-4 border border-white/10">
          <h4 className="font-semibold text-primary mb-2">🔐 Public Key Block</h4>
          <pre className="text-xs text-green-400 font-mono overflow-x-auto whitespace-pre-wrap break-all">
            {pgpKey}
          </pre>
        </div>

        <div className="mt-4 text-center text-sm text-white/60">
          🛡️ Send me secure, encrypted messages using this key!
        </div>
      </div>
    </div>
  )
}

export default Contact
