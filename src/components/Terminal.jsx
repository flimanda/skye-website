import { useState, useRef, useEffect } from 'react'
import anime from 'animejs'
import { Minus, Square, X, Maximize2, Minimize2 } from 'lucide-react'
import { createPortal } from 'react-dom'

const Terminal = ({ 
  title = "terminal", 
  readOnlyContent = "", 
  promptUser = "root",
  promptMachine = "skyemoeller",
  promptPath = "~",
  onCommand = () => {},
  className = "",
  initialFullscreen = false,
  autoFocusOnMount = false
}) => {
  const [isMinimized, setIsMinimized] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(initialFullscreen)
  const [commandHistory, setCommandHistory] = useState([])
  const [currentCommand, setCurrentCommand] = useState("")
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [showCloseError, setShowCloseError] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [commandOutput, setCommandOutput] = useState([])
  const [currentUser] = useState(promptUser || 'skye')
  const [currentPath, setCurrentPath] = useState(promptPath || '~')
  const [secretsFound, setSecretsFound] = useState([])
  const [waitingForPassword, setWaitingForPassword] = useState(false)
  const [pendingSudoCommand, setPendingSudoCommand] = useState("")
  const [passwordAttempts, setPasswordAttempts] = useState(0)
  const [isPasswordMode, setIsPasswordMode] = useState(false)
  const [isSystemLocked, setIsSystemLocked] = useState(false)
  const [isRansomwareLocked, setIsRansomwareLocked] = useState(false)
  
  const inputRef = useRef(null)
  const terminalRef = useRef(null)
  const contentRef = useRef(null)
  const headerRef = useRef(null)
  const outputItemRefs = useRef([])
  const prevIsFullscreenRef = useRef(isFullscreen)
  const prevIsMinimizedRef = useRef(isMinimized)

  // Focus input when terminal is clicked
  const handleTerminalClick = () => {
    if (!isMinimized && !isRansomwareLocked && inputRef.current) {
      inputRef.current.focus()
    }
  }

  // Enhanced command execution with real Linux commands
  const executeCommand = (cmd) => {
    const parts = cmd.split(' ')
    const command = parts[0].toLowerCase()
    const args = parts.slice(1)
    
    let output = ''
    
    switch (command) {
      // Basic Commands (von zentyal.com)
      case 'pwd':
        output = currentPath === '~' ? `/home/${currentUser}` : currentPath
        break
      
      case 'ls':
        if (args.includes('-la') || args.includes('-al')) {
          output = `total 28
 drwxr-xr-x  7 ${currentUser} ${currentUser} 4096 Nov 23 15:30 .
 drwxr-xr-x  3 root   root   4096 Nov 20 10:15 ..
 -rw-r--r--  1 ${currentUser} ${currentUser}  220 Nov 20 10:15 .bash_logout
 -rw-r--r--  1 ${currentUser} ${currentUser} 3771 Nov 20 10:15 .bashrc
 drwx-wx-wx  2 ${currentUser} fsociety  4096 Nov 23 13:37 .fsociety
 drwx------  2 ${currentUser} ${currentUser} 4096 Nov 23 14:20 .ssh
 drwxr-xr-x  3 ${currentUser} ${currentUser} 4096 Nov 23 15:25 projects
 -rw-r--r--  1 ${currentUser} ${currentUser}  807 Nov 20 10:15 .profile
 -rw-------  1 ${currentUser} ${currentUser}   33 Nov 23 15:30 .secret_token`
        } else if (args.includes('-l')) {
          output = `total 16
 drwx------  2 ${currentUser} ${currentUser} 4096 Nov 23 14:20 .ssh
 drwxr-xr-x  3 ${currentUser} ${currentUser} 4096 Nov 23 15:25 projects
 -rw-------  1 ${currentUser} ${currentUser}   33 Nov 23 15:30 .secret_token`
        } else if (args.includes('-a')) {
          output = '.  ..  .bash_logout  .bashrc  .profile  .secret_token  .ssh  projects'
        } else {
          const atHome = currentPath === '~' || currentPath === `/home/${currentUser}`
          if (currentPath.endsWith('/projects')) {
            output = 'readme.txt  notes.txt'
          } else if (currentPath.endsWith('/.ssh')) {
            output = 'config  known_hosts  id_rsa  id_rsa.pub'
          } else if (atHome) {
            output = 'projects  .ssh'
          } else {
            output = ''
          }
        }
        break
      
      case 'whoami':
        if (args.includes('--movie') || args.includes('-m') || args.includes('movie')) {
          const movieQuotes = [
            {
              title: "The Matrix (1999)",
              quote: `"There is no spoon."
  
 __  __       _        _      
|  \/  | __ _| |_ _ __(_)_  __
| |\/| |/ _\` | __| '__| \\ \\/ /
| |  | | (_| | |_| |  | |>  < 
|_|  |_|\\__,_|\\__|_|  |_/_/\\_\\

The question is not who am I, but when am I?`,
              ascii: true
            },
            {
              title: "Fight Club (1999)", 
              quote: `"I am Jack's complete lack of surprise."

 _____ _       _     _      ____ _       _     
|  ___(_) __ _| |__ | |_   / ___| |_   _| |__  
| |_  | |/ _\` | '_ \\| __| | |   | | | | | '_ \\ 
|  _| | | (_| | | | | |_  | |___| | |_| | |_) |
|_|   |_|\\__, |_| |_|\\__|  \\____|_|\\__,_|_.__/ 
         |___/                                 

You met me at a very strange time in my life.`,
              ascii: true
            },
            {
              title: "Mr. Robot (2015-2019)",
              quote: `"Hello, friend."

           .---.        .-----------
          /     \\  __  /    ------
         / /     \\(  )/    -----
        //////   ' \\/ \`   ---
       //// / // :    : ---
      // /   /  /:    |-:
     //  |  \\  \\\\   \\    \\
    //    |  \\  \\\\   \\    \\
   /      |   \\  \\\\   \\    \\
              f_society

Are you a one or a zero? That's the question.`,
              ascii: true
            },
            {
              title: "Blade Runner (1982)",
              quote: `"I've seen things you people wouldn't believe."

██████╗ ██╗      █████╗ ██████╗ ███████╗
██╔══██╗██║     ██╔══██╗██╔══██╗██╔════╝
██████╔╝██║     ███████║██║  ██║█████╗  
██╔══██╗██║     ██╔══██║██║  ██║██╔══╝  
██████╔╝███████╗██║  ██║██████╔╝███████╗
╚═════╝ ╚══════╝╚═╝  ╚═╝╚═════╝ ╚══════╝
 ██████╗ ██╗   ██╗███╗   ███╗███╗   ██╗███████╗██████╗ 
 ██╔══██╗██║   ██║████╗ ████║████╗  ██║██╔════╝██╔══██╗
 ██████╔╝██║   ██║██╔████╔██║██╔██╗ ██║█████╗  ██████╔╝
 ██╔══██╗██║   ██║██║╚██╔╝██║██║╚██╗██║██╔══╝  ██╔══██╗
 ██║  ██║╚██████╔╝██║ ╚═╝ ██║██║ ╚████║███████╗██║  ██║
 ╚═╝  ╚═╝ ╚═════╝ ╚═╝     ╚═╝╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝

Time to die.`,
              ascii: true
            },
            {
              title: "WarGames (1983)",
              quote: `"Shall we play a game?"

█░█░█ ▄▀█ █▀█ █▀▀ ▄▀█ █▀▄▀█ █▀▀ █▀
▀▄▀▄▀ █▀█ █▀▄ █▄█ █▀█ █░▀░█ █▄▄ ▄█

Global Thermonuclear War
[ ] Tic-Tac-Toe         
[ ] Chess
[X] Life

The only winning move is not to play.`,
              ascii: true
            },
            {
              title: "Hackers (1995)",
              quote: `"Hack the planet!"

██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██████╗ ███████╗
██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗██╔════╝
███████║███████║██║     █████╔╝ █████╗  ██████╔╝███████╗
██╔══██║██╔══██║██║     ██╔═██╗ ██╔══╝  ██╔══██╗╚════██║
██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██║  ██║███████║
╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚══════╝

Mess with the best, die like the rest.`,
              ascii: true
            },
            {
              title: "Ghost in the Shell (1995)",
              quote: `"I am not an AI. My codename is Project 2501."

 ██████╗ ██╗████████╗███████╗
██╔════╝ ██║╚══██╔══╝██╔════╝
██║  ███╗██║   ██║   ███████╗
██║   ██║██║   ██║   ╚════██║
╚██████╔╝██║   ██║   ███████║
 ╚═════╝ ╚═╝   ╚═╝   ╚══════╝

When did you last upgrade your ghost?`,
              ascii: true
            },
            {
              title: "WhoAmI (2014)",
              quote: `"Kein System ist sicher."

 _       _                 __  __ _           
| | __ _| |__   ___ _ __  |  \/  (_) ___  ___ 
| |/ _\` | '_ \\ / _ \\ '_ \\ | |\\/| | |/ _ \\
| | (_| | | | |  __/ | | || |  | | |  __/  __/
|_|\\__,_|_| |_|\\___|_| |_||_|  |_|_|\\___|\\___||

Wer bin ich? - Nobody.`,
              ascii: true
            }
          ]
          
          const randomMovie = movieQuotes[Math.floor(Math.random() * movieQuotes.length)]
          output = `${randomMovie.quote}

📽️  ${randomMovie.title}
🎯  Achievement Unlocked: Cinephile Hacker`
          
          if (!secretsFound.includes('whoami_movie')) {
            setSecretsFound(prev => [...prev, 'whoami_movie'])
          }
        } else {
          output = currentUser
        }
        break
      
      case 'date':
        output = new Date().toString()
        break
      
      case 'echo':
        output = args.join(' ')
        break
      
      case 'cat':
        if (!args[0]) {
          output = 'cat: missing file operand\nTry \'cat --help\' for more information.'
        } else if (args[0] === '.secret_token') {
          output = 'SK_SECRET_KEY=ghp_AbCdEf123456789_NEVER_SHARE_THIS_TOKEN'
          if (!secretsFound.includes('secret_token')) {
            setSecretsFound(prev => [...prev, 'secret_token'])
          }
        } else if (args[0] === '/etc/passwd') {
          output = `root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
sys:x:3:3:sys:/dev:/usr/sbin/nologin
${currentUser}:x:1000:1000:Skye Möller:/home/${currentUser}:/bin/bash
discord:x:1001:1001:Discord Bot User:/home/discord:/bin/false
nobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin`
        } else if (args[0] === 'about_skye.js') {
          output = readOnlyContent
        } else if (args[0] === '.bashrc') {
          output = `# ~/.bashrc: executed by bash(1) for non-login shells.
export PATH=$HOME/bin:/usr/local/bin:$PATH
alias ll='ls -alF'
alias la='ls -A'
alias l='ls -CF'
# enable color support of ls
if [ -x /usr/bin/dircolors ]; then
    alias ls='ls --color=auto'
fi`
        } else if (args[0] === '/etc/hosts') {
          output = `127.0.0.1	localhost
 127.0.1.1	skyemoeller
 ::1     ip6-localhost ip6-loopback`
        } else if ((args[0] === 'readme.txt' || args[0] === 'notes.txt') && currentPath.endsWith('/projects')) {
          output = `# Project Notes\n- keep hacking, keep learning\n- this is a demo directory`
        } else {
          output = `cat: ${args[0]}: No such file or directory`
        }
        break
      
      case 'grep':
        if (!args[0]) {
          output = 'grep: missing search pattern\nUsage: grep [OPTION]... PATTERN [FILE]...'
        } else if (args.length === 1) {
          output = 'grep: no input files specified'
        } else if (args.includes('password') || args.includes('secret')) {
          output = 'Found potential secrets in .env file... 👀'
        } else {
          const pattern = args[0]
          const file = args[1]
          if (file === '.bashrc' && pattern === 'alias') {
            output = `alias ll='ls -alF'
alias la='ls -A'
alias l='ls -CF'`
          } else {
            output = `grep: ${pattern}: No matches found in ${file || 'stdin'}`
          }
        }
        break
      
      // System Info Commands
      case 'uname':
        if (args.includes('-a')) {
          output = 'Linux skyemoeller 5.15.0-89-generic #99-Ubuntu SMP Mon Oct 30 20:42:41 UTC 2023 x86_64 x86_64 x86_64 GNU/Linux'
        } else if (args.includes('-r')) {
          output = '5.15.0-89-generic'
        } else if (args.includes('-m')) {
          output = 'x86_64'
        } else if (args.includes('-s')) {
          output = 'Linux'
        } else {
          output = 'Linux'
        }
        break
      
      case 'uptime':
        const now = new Date()
        const uptimeHours = Math.floor(Math.random() * 24) + 1
        const uptimeDays = Math.floor(Math.random() * 100) + 1
        output = ` ${now.toTimeString().slice(0,8)} up ${uptimeDays} days, ${uptimeHours}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}, 1 user, load average: 0.${Math.floor(Math.random() * 99)}, 0.${Math.floor(Math.random() * 99)}, 1.${Math.floor(Math.random() * 99)}`
        break
      
      case 'ps':
        if (args.includes('aux') || args.includes('-aux')) {
          output = `USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root         1  0.0  0.1 167856 11200 ?        Ss   Nov20   0:03 /sbin/init
root         2  0.0  0.0      0     0 ?        S    Nov20   0:00 [kthreadd]
${currentUser}    1337  0.1  0.8 220568 16384 pts/0    Ss   15:30   0:01 bash
${currentUser}    2048  2.1  1.2 823456 24576 pts/0    S+   15:32   0:05 node server.js
${currentUser}    4096  0.0  0.1  11284  2048 pts/0    R+   15:35   0:00 ps aux`
        } else {
          output = `  PID TTY          TIME CMD
 1337 pts/0    00:00:01 bash
 2048 pts/0    00:00:00 node
 4096 pts/0    00:00:00 ps`
        }
        break
      
      case 'top':
        output = 'top - 15:30:42 up 42 days, 13:37, 1 user, load average: 0.42, 0.69, 1.33\nPress q to quit... (this is just a demo 😄)'
        break
      
      case 'free':
        if (args.includes('-h')) {
          output = `              total        used        free      shared  buff/cache   available
 Mem:           7.8G        2.2G        4.4G        120M        1.2G        5.1G
 Swap:          2.0G          0B        2.0G`
        } else {
          output = `              total        used        free      shared  buff/cache   available
 Mem:        8172544     2345678     4567890      123456     1258976     5432109
 Swap:       2097148           0     2097148`
        }
        break
      
      // Network Commands
      case 'ifconfig':
      case 'ip':
        output = `eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500
        inet 192.168.1.42  netmask 255.255.255.0  broadcast 192.168.1.255
        inet6 fe80::1234:5678:9abc:def0  prefixlen 64  scopeid 0x20<link>`
        break
      
      case 'ping':
        if (args[0]) {
          const times = Array.from({ length: 4 }, () => (Math.random() * 20 + 1).toFixed(3))
          output = `PING ${args[0]} (1.2.3.4) 56(84) bytes of data.
64 bytes from ${args[0]}: icmp_seq=1 ttl=64 time=${times[0]} ms
64 bytes from ${args[0]}: icmp_seq=2 ttl=64 time=${times[1]} ms
64 bytes from ${args[0]}: icmp_seq=3 ttl=64 time=${times[2]} ms
64 bytes from ${args[0]}: icmp_seq=4 ttl=64 time=${times[3]} ms

--- ping statistics ---
4 packets transmitted, 4 received, 0% packet loss, time ${(Math.random()*10+5).toFixed(2)}ms
rtt min/avg/max/mdev = ${Math.min(...times)}/${(times.reduce((a,b)=>a+Number(b),0)/4).toFixed(3)}/${Math.max(...times)}/0.${Math.floor(Math.random()*999)} ms`
        } else {
          output = 'ping: usage error: Destination address required'
        }
        break
      
      // File Management
      case 'cd':
        if (!args[0] || args[0] === '~') {
          setCurrentPath('~')
          output = ''
        } else if (args[0] === '.') {
          output = ''
        } else if (args[0] === '..') {
          if (currentPath === '~') {
            output = ''
          } else {
            const parts = currentPath.split('/')
            parts.pop()
            const parent = parts.join('/') || '/'
            if (parent === `/home/${currentUser}` || parent === '/') {
              setCurrentPath('~')
            } else {
              setCurrentPath(parent)
            }
            output = ''
          }
        } else if (args[0].startsWith('/')) {
          if (args[0] === `/home/${currentUser}`) {
            setCurrentPath('~')
            output = ''
          } else if (args[0] === `/home/${currentUser}/projects` || args[0] === `/home/${currentUser}/.ssh`) {
            setCurrentPath(args[0])
            output = ''
          } else {
            output = `cd: ${args[0]}: No such file or directory`
          }
        } else if (args[0] === 'projects') {
          setCurrentPath(`/home/${currentUser}/projects`)
          output = ''
        } else if (args[0] === '.ssh') {
          setCurrentPath(`/home/${currentUser}/.ssh`)
          output = ''
        } else if (args[0] === '.fsociety') {
          output = `Accessing .fsociety directory...`
          setTimeout(() => simulateRansomware(), 100)
          if (!secretsFound.includes('fsociety_ransomware')) {
            setSecretsFound(prev => [...prev, 'fsociety_ransomware'])
          }
        } else {
          output = `cd: ${args[0]}: No such file or directory`
        }
        break
      case 'mkdir':
        if (args[0]) {
          output = `Directory '${args[0]}' created`
        } else {
          output = 'mkdir: missing operand'
        }
        break
      
      case 'touch':
        if (args[0]) {
          output = `File '${args[0]}' created`
        } else {
          output = 'touch: missing operand'
        }
        break
      
      case 'rm':
        if (!args[0]) {
          output = 'rm: missing operand\nTry \'rm --help\' for more information.'
        } else if (args.includes('-rf') && args.includes('/')) {
          output = 'rm: it is dangerous to operate recursively on \'/\'\nrm: use --no-preserve-root to override this failsafe'
        } else if (args[0] === '.secret_token') {
          output = 'rm: cannot remove \'.secret_token\': Permission denied'
        } else {
          output = `rm: cannot remove '${args[0]}': No such file or directory (demo mode)`
        }
        break
      
      case 'cp':
        if (args.length < 2) {
          output = 'cp: missing destination file operand after \'' + (args[0] || '') + '\'\nTry \'cp --help\' for more information.'
        } else {
          output = `cp: cannot stat '${args[0]}': No such file or directory`
        }
        break
      
      case 'mv':
        if (args.length < 2) {
          output = 'mv: missing destination file operand after \'' + (args[0] || '') + '\'\nTry \'mv --help\' for more information.'
        } else {
          output = `mv: cannot stat '${args[0]}': No such file or directory`
        }
        break
      
      case 'find':
        if (!args[0]) {
          output = 'find: missing argument to \'-name\''
        } else if (args.includes('-name') && args[args.indexOf('-name') + 1]) {
          const searchTerm = args[args.indexOf('-name') + 1]
          if (searchTerm === '*.txt') {
            output = './projects/readme.txt\n./documents/notes.txt'
          } else if (searchTerm === '.secret_token') {
            output = './.secret_token'
          } else {
            output = `find: no matches found for '${searchTerm}'`
          }
        } else {
          output = 'find: missing argument to \'-name\''
        }
        break
      
      case 'df':
        if (args.includes('-h')) {
          output = `Filesystem      Size  Used Avail Use% Mounted on
/dev/sda1        20G  8.1G   11G  44% /
/dev/sda2       100G   42G   53G  45% /home
tmpfs           2.0G     0  2.0G   0% /dev/shm`
        } else {
          output = `Filesystem     1K-blocks    Used Available Use% Mounted on
/dev/sda1       20971520 8507392  11796480  44% /
/dev/sda2      104857600 44040192  54865920  45% /home
tmpfs            2097152        0   2097152   0% /dev/shm`
        }
        break
      
      case 'du':
        if (args.includes('-h')) {
          output = `4.0K	./projects
8.0K	./.ssh
12K	.`
        } else {
          output = `4	./projects
8	./.ssh
12	.`
        }
        break
      
      // Secret/Easter Egg Commands
      case 'hack':
        output = `Connecting to target...`
        // Start Hollywood-like hack simulation asynchronously
        setTimeout(() => simulateHack(), 100)
        if (!secretsFound.includes('hack')) {
          setSecretsFound(prev => [...prev, 'hack'])
        }
        break
      
      case 'matrix':
        output = `Wake up, ${currentUser}...`
        // Render digital rain
        setTimeout(() => simulateMatrix(), 50)
        if (!secretsFound.includes('matrix')) {
          setSecretsFound(prev => [...prev, 'matrix'])
        }
        break

      case 'fsociety':
      case 'mrrobot':
        const fsocietyMessages = [
          {
            title: "Mr. Robot - S01E01",
            message: `Hello, friend.

██████╗ ██╗     ██╗   ██╗     ██████╗ ██╗██╗     
██╔══██╗██║     ██║   ██║     ██╔══██╗██║██║     
██████╔╝██║     ██║   ██║     ██████╔╝██║██║     
██╔══██╗██║     ██║   ██║     ██╔═══╝ ██║██║     
██████╔╝███████╗╚██████╔╝     ██║     ██║███████╗
╚═════╝ ╚══════╝ ╚═════╝      ╚═╝     ╚═╝╚══════╝

"What is it about society that disappoints you so much?"

The world itself's just one big hoax.
Spamming each other with our running commentary of bullshit.
Masquerading as insight, our social media faking as intimacy.

Or is it that we voted for this?
Not with our rigged elections, but with our things, our property, our money.`
          },
          {
            title: "fsociety.dat",
            message: `███████╗███████╗ ██████╗  ██████╗██╗███████╗████████╗██╗   ██╗
██╔════╝██╔════╝██╔═══██╗██╔════╝██║██╔════╝╚══██╔══╝╚██╗ ██╔╝
█████╗  ███████╗██║   ██║██║     ██║█████╗     ██║    ╚████╔╝ 
██╔══╝  ╚════██║██║   ██║██║     ██║██╔══╝     ██║     ╚██╔╝  
██║     ███████║╚██████╔╝╚██████╗██║███████╗   ██║      ██║   
╚═╝     ╚══════╝ ╚═════╝  ╚═════╝╚═╝╚══════╝   ╚═╝      ╚═╝   

> OPERATION: SHUTDOWN E-CORP
> STATUS: INITIALIZED
> TARGET: GLOBAL FINANCIAL SYSTEM
> ENCRYPTION: 256-BIT AES
> BACKDOOR: ACTIVE

"We're gonna save the world."

Available commands:
• cd .fsociety    - Enter the rabbit hole (⚠️  DANGER!)
• cat .secret_token - Find hidden credentials
• sudo make me a sandwich - Test your privileges

Remember: "Control is an illusion."`
          },
          {
            title: "Elliot's Thoughts",
            message: `Hello, friend. Hello, friend?

    ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
    ░  ╔═╗┬  ┬  ┬┌─┐┌┬┐  ╔═╗┬  ┬┌─┐┬─┐  ░
    ░  ║╣ │  │  ││ ││ │  ║ ║└┐┌┘├┤ ├┬┘  ░
    ░  ╚═╝┴─┘┴─┘┴└─┘┴ ┴  ╚═╝ └┘ └─┘┴└─  ░
    ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░

That's lame. Maybe I should give you a name...

But that's a slippery slope.
You're only in my head.
We have to remember that.

Shit. It's actually happened.
I'm talking to an imaginary person.

What I'm about to tell you is top secret.
A conspiracy bigger than all of us.
There's a powerful group of people out there
that are secretly running the world.

I'm talking about the guys no one knows about,
the guys that are invisible.
The top 1% of the top 1%.

The guys that play God without permission.`
          }
        ]
        
        const randomMessage = fsocietyMessages[Math.floor(Math.random() * fsocietyMessages.length)]
        output = `${randomMessage.message}

🎭 Source: ${randomMessage.title}
🔓 Hint: Try "cd .fsociety" if you dare...`
        
        if (!secretsFound.includes('fsociety')) {
          setSecretsFound(prev => [...prev, 'fsociety'])
        }
        break
      
      case 'sudo':
        // Setze sudo command als pending und frage nach Passwort
        setPendingSudoCommand(args.join(' '))
        setWaitingForPassword(true)
        setIsPasswordMode(true)
        setPasswordAttempts(0)
        output = `[sudo] password for ${currentUser}:`
        return output
      
      case 'cowsay':
        const message = args.join(' ') || 'Hello from Skye!'
        output = ` _${Array(message.length + 2).fill('_').join('')}_
< ${message} >
 -${Array(message.length + 2).fill('-').join('')}-
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||`
        break
      
      case 'fortune':
        const fortunes = [
          'In a world of 1s and 0s, be a 2.',
          'There are only 10 types of people: those who understand binary and those who don\'t.',
          'Real programmers count from 0.',
          'It works on my machine! - Every developer ever',
          '99 little bugs in the code, 99 little bugs...'
        ]
        output = fortunes[Math.floor(Math.random() * fortunes.length)]
        break
      
      case 'secrets':
        output = `Found secrets: ${secretsFound.length}
${secretsFound.map(s => `🎯 ${s}`).join('\n')}
${secretsFound.length === 0 ? 'Try commands like: hack, matrix, sudo make me a sandwich' : ''}`
        break
      
      case 'help':
      case '--help':
        output = `Available commands:
Basic: pwd, ls [-la|-l|-a], cd [dir], whoami [--movie], date, echo, cat, clear
System: uname [-a|-r|-m|-s], uptime, ps [aux], top, free [-h]
Network: ping <host>, ifconfig, ip
Files: mkdir, touch, rm, cp, mv, find [-name], grep, df [-h], du [-h]
Fun: hack, matrix, cowsay [text], fortune, secrets, fsociety|mrrobot
Advanced: sudo <cmd>, git [status|log], exit
 
 Sudo commands: Try 'sudo make me a sandwich' or 'sudo reboot'
 Valid passwords: admin, password, skye, 123456, ${currentUser}
 
 Special files: cat .secret_token, cat .bashrc, cat /etc/passwd
 Examples: ls -la, grep alias .bashrc, find -name "*.txt"
 Type 'secrets' to see found easter eggs!`
        break
      
      case 'clear':
        setCommandOutput([])
        output = '' // Clear command executed successfully
        break
      
      case 'exit':
        output = 'logout\n\n[Process completed]'
        setTimeout(() => setIsMinimized(true), 300)
        break
      
      // Git commands (als Bonus)
      case 'git':
        if (args[0] === 'status') {
          output = `On branch main
Your branch is up to date with 'origin/main'.

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  
	modified:   src/components/Terminal.jsx
	
no changes added to commit (use "git add" and "git commit")`
        } else if (args[0] === 'log') {
          output = `commit abc123def456 (HEAD -> main)
Author: Skye Möller <mail@skyemoeller.dev>
Date:   ${new Date().toLocaleDateString()}

    feat: Add interactive terminal with bash commands
    
    - Implemented real Linux command responses
    - Added secret easter eggs and hidden features
    - Enhanced user experience with authentic terminal feel`
        } else {
          output = `git: '${args[0]}' is not a git command. See 'git --help'.`
        }
        break
      
      // Additional Linux commands
      case 'history':
        output = commandHistory.map((cmd, index) => `${index + 1}  ${cmd}`).join('\n')
        break
      
      case 'which':
        if (!args[0]) {
          output = 'which: missing argument'
        } else {
          const commonCommands = ['bash', 'ls', 'cat', 'grep', 'sudo', 'git', 'node', 'npm']
          if (commonCommands.includes(args[0])) {
            output = `/usr/bin/${args[0]}`
          } else {
            output = `which: no ${args[0]} in (/usr/local/bin:/usr/bin:/bin)`
          }
        }
        break
      
      case 'id':
        output = `uid=1000(${currentUser}) gid=1000(${currentUser}) groups=1000(${currentUser}),4(adm),27(sudo),999(docker)`
        break
      
      case 'hostname':
        output = 'skyemoeller'
        break
      
      case 'env':
        output = `USER=${currentUser}
HOME=/home/${currentUser}
SHELL=/bin/bash
PATH=/usr/local/bin:/usr/bin:/bin
LANG=en_US.UTF-8
TERM=xterm-256color
PWD=${currentPath === '~' ? `/home/${currentUser}` : currentPath}`
        break
      
      case 'alias':
        output = `alias l='ls -CF'
alias la='ls -A'
alias ll='ls -alF'
alias ls='ls --color=auto'`
        break
      
      case 'w':
      case 'who':
        output = `${currentUser} pts/0        ${new Date().toISOString().slice(0, 16).replace('T', ' ')} (terminal)`
        break
      
      case 'last':
        output = `${currentUser} pts/0        terminal         ${new Date().toDateString()} ${new Date().toTimeString().slice(0, 5)} - ${new Date().toTimeString().slice(0, 5)}  (00:01)
${currentUser} pts/0        terminal         ${new Date(Date.now() - 86400000).toDateString()} 09:15 - 18:30  (09:15)`
        break
      
      // PGP/GPG Commands
      case 'pgp':
      case 'pubkey':
      case 'gpg':
        if (args[0] === '--fingerprint' || args[0] === '-f') {
          output = `🔐 PGP Public Key Information:

Fingerprint: 43BD 254F 00E3 9622 2301 C27F 4BAA 9D1E 68E9 CC67
Key Type:    255-bit EdDSA (Ed25519)
Created:     2025-08-15
User IDs:    Skye Möller <mail@skyemoeller.dev>
             + 9 additional email aliases

📧 Secure Communication Available!
Use 'pgp --export' to see full public key`
        } else if (args[0] === '--export' || args[0] === '-e') {
          output = `-----BEGIN PGP PUBLIC KEY BLOCK-----
Comment: Benutzer-ID:	Skye Möller <flimando@skyemoeller.dev>
Comment: alias:	Skye Möller <mail@skyemoeller.dev>
Comment: alias:	Skye Möller <skye@skyemoeller.dev>
Comment: alias:	Skye Möller <anfragen@skyemoeller.dev>
Comment: alias:	Skye Möller <security@skyemoeller.dev>
Comment: alias:	Skye Möller <login@skyemoeller.dev>
Comment: alias:	Skye Möller <spam@skyemoeller.dev>
Comment: alias:	Skye Möller <contact@skyemoeller.dev>
Comment: alias:	Skye Möller <kontakt@skyemoeller.dev>
Comment: alias:	Skye Möller <flimanda@skyemoeller.dev>
Comment: alias:	Skye Möller <flimand@skyemoeller.dev>
Comment: Gültig seit:	15.08.2025 14:24
Comment: Typ:	255-bit EdDSA (geheimer Schlüssel verfügbar)
Comment: Verwendung:	Signieren, Verschlüsselung, Benutzerkennungen beglaubigen, SSH Authentifizierung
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
-----END PGP PUBLIC KEY BLOCK-----
🔐 Use this key to encrypt messages to me securely!

Pro-Tip: Import with 'gpg --import <keyfile>'
Verify with: 'gpg --fingerprint 43BD254F00E396222301C27F4BAA9D1E68E9CC67'`
        } else if (args[0] === '--verify' || args[0] === '-v') {
          output = `🔍 PGP Key Verification:

Key ID: 68E9CC67
Full Fingerprint: 43BD 254F 00E3 9622 2301 C27F 4BAA 9D1E 68E9 CC67

✅ Key is valid and authentic
✅ All user IDs properly signed
✅ No revocation signatures found
✅ Strong encryption algorithm (EdDSA)

🛡️ This key can be trusted for secure communication!

Available commands:
• pgp --fingerprint  - Show key fingerprint
• pgp --export       - Export full public key
• pgp --help         - Show all options`
        } else if (args[0] === '--help' || args[0] === '-h') {
          output = `🔐 PGP/GPG Command Help:

Usage: pgp [OPTIONS]

Options:
  --fingerprint, -f    Show key fingerprint and info
  --export, -e         Export full public key block
  --verify, -v         Verify key authenticity
  --help, -h           Show this help message

Aliases: pubkey, gpg

Examples:
  pgp --fingerprint    # Quick key info
  pgp --export         # Full key for import
  gpg --verify         # Verify key integrity

🚀 For secure communication with Skye!`
        } else {
          output = `🔐 PGP Public Key Available!

Fingerprint: 43BD254F00E396222301C27F4BAA9D1E68E9CC67
Owner: Skye Möller <mail@skyemoeller.dev>
Type: 255-bit EdDSA (Ed25519)

Available options:
• pgp --fingerprint  - Show detailed key info
• pgp --export       - Get full public key
• pgp --verify       - Verify key integrity
• pgp --help         - Show all commands

🛡️ Send me encrypted messages securely!`
        }
        
        if (!secretsFound.includes('pgp_security')) {
          setSecretsFound(prev => [...prev, 'pgp_security'])
        }
        break
      
      case 'head':
        if (!args[0]) {
          output = 'head: missing file operand'
        } else if (args[0] === '.bashrc') {
          output = `# ~/.bashrc: executed by bash(1) for non-login shells.
export PATH=$HOME/bin:/usr/local/bin:$PATH
alias ll='ls -alF'
alias la='ls -A'
alias l='ls -CF'`
        } else {
          output = `head: cannot open '${args[0]}' for reading: No such file or directory`
        }
        break
      
      case 'tail':
        if (!args[0]) {
          output = 'tail: missing file operand'
        } else if (args[0] === '.bashrc') {
          output = `# enable color support of ls
if [ -x /usr/bin/dircolors ]; then
    alias ls='ls --color=auto'
fi`
        } else {
          output = `tail: cannot open '${args[0]}' for reading: No such file or directory`
        }
        break
      
      default:
        output = `bash: ${command}: command not found
Try 'help' for available commands!`
    }
    
    return output
  }

  // Führe sudo-Kommando nach erfolgreicher Authentifizierung aus
  const executeSudoCommand = (sudoCmd) => {
    let output = ''
    
    if (sudoCmd === 'make me a sandwich') {
      output = 'Okay, making you a sandwich! 🥪 (XKCD reference found!)'
      if (!secretsFound.includes('xkcd')) {
        setSecretsFound(prev => [...prev, 'xkcd'])
      }
    } else if (sudoCmd.startsWith('rm') && sudoCmd.includes('-rf') && sudoCmd.includes('/')) {
      output = `${currentUser} is not in the sudoers file. This incident will be reported.
Also, don't try to delete everything! 😅`
    } else if (sudoCmd.startsWith('apt update') || sudoCmd.startsWith('apt install')) {
      output = `Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
All packages are up to date. (This is just a demo!)`
    } else if (sudoCmd === 'reboot') {
      output = `Broadcast message from ${currentUser}@skyemoeller:
The system is going down for reboot NOW!`
      setTimeout(() => simulateReboot(), 200)
    } else if (sudoCmd === 'shutdown now') {
      output = `Broadcast message from ${currentUser}@skyemoeller:
The system is going down for poweroff NOW!
(Don't worry, just a simulation! 💻)`
    } else if (sudoCmd.startsWith('systemctl')) {
      const service = sudoCmd.split(' ')[1] || 'unknown'
      const action = sudoCmd.split(' ')[2] || 'status'
      output = `● ${service}.service - ${service} service
   Loaded: loaded (/etc/systemd/system/${service}.service; enabled)
   Active: ${action === 'start' ? 'active (running)' : 'inactive (dead)'} since ${new Date().toLocaleDateString()}`
    } else if (sudoCmd === 'su') {
      output = `root@skyemoeller:${currentPath}# 
Welcome to root access! (Demo mode - no real privileges granted)`
    } else {
      output = `Command executed with sudo privileges: ${sudoCmd}
(This is a demo - no actual system changes made)`
    }
    
    return output
  }

  // Handle command execution
  const handleKeyDown = (e) => {
    if (isSystemLocked) {
      // ignore input during lock
      e.preventDefault()
      return
    }
    
    // TOTAL RANSOMWARE LOCKDOWN - Nothing works except escape mechanism
    if (isRansomwareLocked) {
      e.preventDefault()
      return
    }
    if (e.key === 'Enter') {
      e.preventDefault()
      const command = currentCommand.trim()
      
      if (waitingForPassword) {
        // Passwort-Verarbeitung
        const password = currentCommand
        const maskedPassword = '●'.repeat(password.length)
        
        // Korrekte Passwörter
        const validPasswords = ['admin', 'password', 'skye', '123456', currentUser]
        
        if (validPasswords.includes(password.toLowerCase())) {
          // Erfolgreich authentifiziert
          const sudoOutput = executeSudoCommand(pendingSudoCommand)
          const newOutput = [...commandOutput, 
            { command: maskedPassword, output: '', timestamp: new Date(), isPassword: true },
            { command: `sudo ${pendingSudoCommand}`, output: sudoOutput, timestamp: new Date(), isSudo: true }
          ]
          setCommandOutput(newOutput)
          
          // Reset sudo state
          setWaitingForPassword(false)
          setPendingSudoCommand("")
          setIsPasswordMode(false)
          setPasswordAttempts(0)
        } else {
          // Falsches Passwort
          const attempts = passwordAttempts + 1
          setPasswordAttempts(attempts)
          
          let errorOutput = 'Sorry, try again.'
          
          if (attempts >= 3) {
            errorOutput = `sudo: ${attempts} incorrect password attempts
${currentUser} is not in the sudoers file. This incident will be reported.`
            setWaitingForPassword(false)
            setPendingSudoCommand("")
            setIsPasswordMode(false)
            setPasswordAttempts(0)
          } else {
            errorOutput += `\n[sudo] password for ${currentUser}:`
          }
          
          const newOutput = [...commandOutput, 
            { command: maskedPassword, output: errorOutput, timestamp: new Date(), isPassword: true }
          ]
          setCommandOutput(newOutput)
          
          if (attempts < 3) {
            // Weiter auf Passwort warten
            setCurrentCommand("")
            return
          }
        }
        
        setCurrentCommand("")
        return
      }
      
      if (command) {
        // Handle clear: fade out entries, then clear without adding output line
        if (command.toLowerCase() === 'clear') {
          const newHistory = [...commandHistory, command]
          setCommandHistory(newHistory)

          if (contentRef.current) {
            const nodes = contentRef.current.querySelectorAll('[data-terminal-entry="true"]')
            if (nodes.length > 0) {
              anime({
                targets: nodes,
                opacity: [1, 0],
                translateY: [0, 4],
                duration: 180,
                easing: 'easeInOutSine',
                complete: () => {
                  setCommandOutput([])
                }
              })
            } else {
              setCommandOutput([])
            }
          } else {
            setCommandOutput([])
          }
          
          // External handler
          onCommand(command)
          
          setCurrentCommand("")
          setHistoryIndex(-1)
          return
        }

        const newHistory = [...commandHistory, command]
        setCommandHistory(newHistory)
        
        // Execute command and get output
        const output = executeCommand(command)
        const newOutput = [...commandOutput, { command, output, timestamp: new Date() }]
        setCommandOutput(newOutput)
        
        // Call original onCommand for external handling
        onCommand(command)
        
        setCurrentCommand("")
        setHistoryIndex(-1)
      }
    } else if (e.key === 'ArrowUp' && !isPasswordMode) {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(newIndex)
        setCurrentCommand(commandHistory[newIndex])
      }
    } else if (e.key === 'ArrowDown' && !isPasswordMode) {
      e.preventDefault()
      if (historyIndex >= 0) {
        const newIndex = historyIndex + 1
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1)
          setCurrentCommand("")
        } else {
          setHistoryIndex(newIndex)
          setCurrentCommand(commandHistory[newIndex])
        }
      }
    }
  }

  // Auto-scroll to bottom when content changes
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight
    }
  }, [readOnlyContent, commandHistory, commandOutput])

  // Animate header on mount
  useEffect(() => {
    if (headerRef.current) {
      anime({
        targets: headerRef.current,
        translateY: [-8, 0],
        opacity: [0, 1],
        duration: 350,
        easing: 'easeOutQuad'
      })
    }
  }, [])

  // Animate new output items
  useEffect(() => {
    if (!contentRef.current) return
    const nodes = Array.from(contentRef.current.querySelectorAll('[data-terminal-entry="true"]'))
    const toAnimate = nodes.filter((el) => {
      const styles = window.getComputedStyle(el)
      return styles.opacity === '0'
    })
    if (toAnimate.length > 0) {
      anime({
        targets: toAnimate,
        opacity: [0, 1],
        translateY: [6, 0],
        duration: 220,
        easing: 'easeOutSine',
        delay: anime.stagger(20)
      })
    }
  }, [commandOutput])

  // Animate fullscreen transitions (enter vs exit)
  useEffect(() => {
    if (!terminalRef.current) return

    const wasFullscreen = prevIsFullscreenRef.current

    if (!wasFullscreen && isFullscreen) {
      // Entering fullscreen: subtle zoom-in
      anime({
        targets: terminalRef.current,
        opacity: [0.96, 1],
        scale: [0.98, 1],
        duration: 220,
        easing: 'easeOutCubic'
      })
    } else if (wasFullscreen && !isFullscreen) {
      // Exiting fullscreen: ease down with slight drop
      anime({
        targets: terminalRef.current,
        opacity: [0.92, 1],
        translateY: [-6, 0],
        scale: [1.02, 1],
        duration: 260,
        easing: 'easeOutQuad'
      })
    }

    prevIsFullscreenRef.current = isFullscreen

    // Body scroll lock while fullscreen
    if (isFullscreen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [isFullscreen])

  // Animate restoring from minimized state
  useEffect(() => {
    if (!terminalRef.current) return
    const wasMinimized = prevIsMinimizedRef.current
    if (wasMinimized && !isMinimized) {
      // Reappearing terminal animation
      anime({
        targets: terminalRef.current,
        opacity: [0, 1],
        translateY: [12, 0],
        scale: [0.96, 1],
        duration: 300,
        easing: 'easeOutQuart'
      })
    }
    prevIsMinimizedRef.current = isMinimized
  }, [isMinimized])

  // Focus input when not minimized and explicitly allowed
  useEffect(() => {
    if (autoFocusOnMount && !isMinimized && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 100)
    }
  }, [isMinimized, autoFocusOnMount])

  // Reboot simulation (Hollywood style)
  const simulateReboot = () => {
    setIsSystemLocked(true)
    const phases = [
      'Saving session... done.',
      'Stopping services: [ OK ]',
      'Unmounting filesystems: [ OK ]',
      'Powering off...',
      '---',
      'BIOS v1.23.04\nCopyright (C) 2003-2025 Skye Corp',
      'Memory Test: 16384M OK',
      'Detecting storage... /dev/sda [ OK ]',
      'Bootloader: GRUB 2.06',
      'Loading Linux 5.15.0-89-generic ...',
      'Loading initial ramdisk ...',
      '[    0.000000] Initializing cgroup subsys cpuset',
      '[    0.000000] Initializing cgroup subsys cpu',
      '[    0.120514] PCI: Probing devices...',
      '[    0.987321] NET: Registered protocol family 17',
      '[    1.342871] EXT4-fs (sda1): mounted with ordered data mode. Opts: (null)',
      '[    2.144122] systemd[1]: Reached target Multi-User System.',
      'Starting tty1 ...',
      'Ubuntu 22.04 skyemoeller tty1',
      '',
      `${currentUser}@skyemoeller login: ${currentUser}`,
      'Password: ********',
      'Last login: ' + new Date().toString(),
      '',
      `Welcome back, ${currentUser}!`,
    ]
    const buffer = []
    const push = (line) => {
      buffer.push(line)
      setCommandOutput([{ command: '', output: buffer.join('\n'), timestamp: new Date() }])
    }
    let i = 0
    const timer = setInterval(() => {
      push(phases[i])
      i += 1
      if (i >= phases.length) {
        clearInterval(timer)
        setTimeout(() => {
          setIsSystemLocked(false)
          setCommandOutput(prev => [...prev, { command: '', output: 'System ready.', timestamp: new Date() }])
        }, 300)
      }
    }, 260)
  }

  // Hack simulation (Hollywood montage)
  const simulateHack = () => {
    setIsSystemLocked(true)
    const frames = [
      'Initializing network scanner...',
      'Scanning 256 hosts on 192.168.1.0/24',
      '[+] Open ports found: 22/tcp, 80/tcp, 443/tcp',
      'Starting dictionary attack on ssh://target ...',
      '[####>---------------------------] 12%',
      '[###########>--------------------] 37%',
      '[######################>---------] 68%',
      '[###############################>] 100%',
      'Credentials found: user=admin pass=admin',
      'Establishing reverse shell...',
      'tty session opened (demo) 🐚',
      'Dumping secrets...',
      'API_KEY=sk_live_************************',
      'WEBHOOK_SECRET=whsec_********************',
      'Exfiltration complete. Closing connection.',
    ]
    const out = []
    const push = (line) => {
      out.push(line)
      setCommandOutput([{ command: '', output: out.join('\n'), timestamp: new Date() }])
    }
    let i = 0
    const timer = setInterval(() => {
      push(frames[i])
      i += 1
      if (i >= frames.length) {
        clearInterval(timer)
        setTimeout(() => setIsSystemLocked(false), 400)
      }
    }, 140)
  }

  // CINEMATIC Matrix digital rain simulation - FILMREIF! 🎬
  const simulateMatrix = () => {
    setIsSystemLocked(true)
    
    // Matrix katakana & ASCII characters für authentischen Look
    const matrixChars = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ:・."<>*+-_=¦|[]'
    const numColumns = 40
    const numRows = 20
    
    // Initialize falling columns with different speeds and lengths
    const columns = Array.from({ length: numColumns }, () => ({
      chars: Array.from({ length: numRows }, () => ' '),
      speed: Math.random() * 3 + 1, // Different falling speeds
      counter: Math.random() * 100,
      head: -Math.floor(Math.random() * numRows) // Start above screen
    }))
    
    let frame = 0
    const maxFrames = 60 // Longer animation
    
    const tick = () => {
      // Update each column
      columns.forEach((column, colIndex) => {
        column.counter += column.speed
        
        if (column.counter >= 3) {
          column.counter = 0
          column.head++
          
          // Clear previous character
          if (column.head > 0 && column.head < numRows) {
            column.chars[column.head - 1] = ' '
          }
          
          // Add new character at head
          if (column.head >= 0 && column.head < numRows) {
            column.chars[column.head] = matrixChars[Math.floor(Math.random() * matrixChars.length)]
          }
          
          // Randomly change some characters in the tail
          for (let i = 0; i < numRows; i++) {
            if (Math.random() < 0.05 && column.chars[i] !== ' ') {
              column.chars[i] = matrixChars[Math.floor(Math.random() * matrixChars.length)]
            }
          }
          
          // Reset column when it goes off screen
          if (column.head > numRows + 10) {
            column.head = -Math.floor(Math.random() * numRows)
            column.speed = Math.random() * 3 + 1
            for (let i = 0; i < numRows; i++) {
              column.chars[i] = ' '
            }
          }
        }
      })
      
      // Build the display output
      let output = ''
      
      // Header with Matrix quotes that change
      const matrixQuotes = [
        '"Unfortunately, no one can be told what the Matrix is. You have to see it for yourself."',
        '"This is your last chance. After this, there is no going back."',
        '"Free your mind."',
        '"There is no spoon."',
        '"The Matrix is a system, Neo. That system is our enemy."',
        '"Welcome to the desert of the real."'
      ]
      
      if (frame < 10) {
        output += '█▓▒░ ENTERING THE MATRIX ░▒▓█\n\n'
      } else if (frame < 20) {
        output += '🔴 RED PILL or 🔵 BLUE PILL?\n\n'
      } else if (frame < 35) {
        output += matrixQuotes[Math.floor(frame / 6) % matrixQuotes.length] + '\n\n'
      } else {
        output += 'THE MATRIX HAS YOU...\n\n'
      }
      
      // Render the falling digital rain
      for (let row = 0; row < numRows; row++) {
        let line = ''
        for (let col = 0; col < numColumns; col++) {
          const char = columns[col].chars[row]
          line += char
        }
        output += line + '\n'
      }
      
      // Add dramatic footer
      if (frame > 30) {
        output += '\n"Follow the white rabbit..." 🐰'
      }
      if (frame > 40) {
        output += '\n"Knock, knock, Neo." 👤'
      }
      if (frame > 50) {
        output += '\n\n🕶️ MORPHEUS AWAITS YOUR CHOICE 🕶️'
      }
      
      setCommandOutput([{ command: '', output: output, timestamp: new Date() }])
      
      frame++
      if (frame < maxFrames) {
        setTimeout(tick, 150) // Slower for more cinematic effect
      } else {
        // Epic ending sequence
        const endings = [
          `Wake up, ${currentUser}...
The Matrix has you.

Follow the white rabbit.
🐰⚪

"Morpheus is fighting Neo!"

██████╗ ███████╗ █████╗ ██╗     ██╗████████╗██╗   ██╗
██╔══██╗██╔════╝██╔══██╗██║     ██║╚══██╔══╝╚██╗ ██╔╝
██████╔╝█████╗  ███████║██║     ██║   ██║    ╚████╔╝ 
██╔══██╗██╔══╝  ██╔══██║██║     ██║   ██║     ╚██╔╝  
██║  ██║███████╗██║  ██║███████╗██║   ██║      ██║   
╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚══════╝╚═╝   ╚═╝      ╚═╝   

CONNECTION SEVERED...
RETURNING TO REALITY...`,

          `"There is a difference between knowing the path and walking the path."

System.out.println("Hello World");
                ↓
System.out.println("Hello Real World");

The choice is yours, ${currentUser}.
🔴 or 🔵?`
        ]
        
        setTimeout(() => {
          setIsSystemLocked(false)
          const randomEnding = endings[Math.floor(Math.random() * endings.length)]
          setCommandOutput(prev => [...prev, { 
            command: '', 
            output: randomEnding, 
            timestamp: new Date() 
          }])
        }, 500)
      }
    }
    
    tick()
  }

  // Ransomware simulation (fsociety style) - TOTAL LOCKDOWN!
  const simulateRansomware = () => {
    setIsRansomwareLocked(true)  // Special ransomware lock - no escape!
    const frames = [
      'WARNING: Unauthorized access detected!',
      'Initiating security lockdown...',
      '███████████████████████████████████████',
      '',
      '🚨 YOUR SYSTEM HAS BEEN ENCRYPTED! 🚨',
      '',
      '┌─────────────────────────────────────┐',
      '│                                     │',
      '│        🔐 FSOCIETY RANSOMWARE 🔐    │',
      '│                                     │',
      '│  All your files have been encrypted │',
      '│  with military-grade encryption.    │',
      '│                                     │',
      '│  Your important files like:         │',
      '│  • Documents                        │',
      '│  • Photos                          │',
      '│  • Videos                          │',
      '│  • Source Code                     │',
      '│                                     │',
      '│  Are now LOCKED! 🔒                │',
      '│                                     │',
      '│  To decrypt your files, send:       │',
      '│  💸 500 Bitcoin to:                │',
      '│  1FsOc13TyDecr7pt10nK3y            │',
      '│                                     │',
      '│  Time remaining: 72:00:00           │',
      '│  After that, files will be          │',
      '│  PERMANENTLY DELETED! ⚠️           │',
      '│                                     │',
      '│  Contact: mrrobot@fsociety.onion    │',
      '│                                     │',
      '└─────────────────────────────────────┘',
      '',
      '🔥 SYSTEM COMPROMISED 🔥',
      '',
      'Just kidding! This is a demo. 😄',
      'BUT... your terminal is now LOCKED! 🔒',
      '⚠️  ALL COMMANDS DISABLED UNTIL REFRESH!'
    ]
    
    const out = []
    const push = (line) => {
      out.push(line)
      setCommandOutput([{ command: '', output: out.join('\n'), timestamp: new Date() }])
    }
    
    let i = 0
    const timer = setInterval(() => {
      push(frames[i])
      i += 1
      if (i >= frames.length) {
        clearInterval(timer)
        // NO AUTO-UNLOCK! Ransomware stays until terminal is closed/escaped!
      }
    }, 200)
  }

  if (isMinimized) {
    return (
      <div className={`inline-block ${className}`}>
        <div 
          className="glass-effect p-2 rounded-lg cursor-pointer border border-white/20"
          onClick={(e) => {
            // Animate the button as a cue and then restore terminal with a smooth pop-in
            const el = e.currentTarget
            anime({ targets: el, scale: [1, 0.96, 1.02, 1], duration: 300, easing: 'easeOutCubic' })
            setTimeout(() => setIsMinimized(false), 120)
          }}
          onMouseDown={(e) => {
            const el = e.currentTarget
            anime.remove(el)
            anime({ targets: el, scale: 0.98, duration: 100, easing: 'easeOutSine' })
          }}
          onMouseUp={(e) => {
            const el = e.currentTarget
            anime.remove(el)
            anime({ targets: el, scale: 1, duration: 120, easing: 'easeOutCubic' })
          }}
        >
          <span className="text-white/70 text-sm">{title}</span>
        </div>
      </div>
    )
  }

  const content = (
    <div 
      ref={terminalRef}
      className={`
        bg-gray-900 shadow-2xl flex flex-col transition-[box-shadow] duration-200
        ${isFullscreen 
          ? 'fixed inset-4 z-[9999] !w-auto !h-auto !max-w-none !max-h-none !m-0 !mx-0 !my-0 !text-left rounded-lg border border-white/20' 
          : `relative rounded-lg border border-white/20 ${className}`
        } 
      `}
      onClick={handleTerminalClick}
    >
      {/* Terminal Header */}
      <div 
        className="flex items-center justify-between bg-gray-800 px-4 py-3 rounded-t-lg border-b border-white/10"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        ref={headerRef}
      >
        <div className="flex items-center space-x-3">
          <button
            onClick={(e) => {
              e.stopPropagation()
              
              // ESCAPE MECHANISM: If ransomware locked AND in fullscreen, allow escape!
              if (isRansomwareLocked && isFullscreen) {
                // EMERGENCY ESCAPE FROM RANSOMWARE!
                setIsRansomwareLocked(false)
                setIsFullscreen(false)
                setCommandOutput([]) // Clear all output
                setCurrentCommand("")
                setCommandHistory([])
                return
              }
              
              setShowCloseError(true)
              setTimeout(() => setShowCloseError(false), 3000)
            }}
            className="w-4 h-4 bg-red-500 rounded-full hover:bg-red-600 transition-colors relative flex items-center justify-center"
            title={isRansomwareLocked && isFullscreen ? "🆘 EMERGENCY EXIT - Escape Ransomware!" : "Schließen"}
          >
            {isHovering && (
              <X size={10} className="text-red-900 absolute" />
            )}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsMinimized(true)
            }}
            className="w-4 h-4 bg-yellow-500 rounded-full hover:bg-yellow-600 transition-colors relative flex items-center justify-center"
            title="Minimieren"
          >
            {isHovering && (
              <Minus size={10} className="text-yellow-900 absolute" />
            )}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsFullscreen(!isFullscreen)
            }}
            className="w-4 h-4 bg-green-500 rounded-full hover:bg-green-600 transition-colors relative flex items-center justify-center"
            title={isFullscreen ? "Fenster" : "Vollbild"}
          >
            {isHovering && (
              <div className="absolute">
                {isFullscreen ? (
                  <Minimize2 size={9} className="text-green-900" />
                ) : (
                  <div className="w-2 h-2 border border-green-900 bg-transparent"></div>
                )}
              </div>
            )}
          </button>
        </div>
        
        <span className="text-white/70 text-sm font-mono">{title}</span>
        
        {/* Platzhalter für symmetrie */}
        <div className="w-16"></div>
      </div>

      {/* Terminal Content */}
      <div 
        ref={contentRef}
        className={`
          bg-black text-green-400 font-mono text-sm p-4 overflow-y-auto
          ${isFullscreen ? 'flex-1 min-h-0' : 'h-64'}
        `}
      >
        {/* Read-only content (nicht editierbar) */}
        <pre className="whitespace-pre-wrap text-green-400 select-text">
          {readOnlyContent}
        </pre>
        
        {/* Command history with output */}
        {commandOutput.map((entry, index) => (
          <div
            key={index}
            className="mt-2 opacity-0"
            data-terminal-entry="true"
            ref={(el) => (outputItemRefs.current[index] = el)}
          >
            <div className="flex items-center">
              <span className="text-green-400 select-none">
                {promptUser}@{promptMachine}:{currentPath}#&nbsp;
              </span>
              <span className="text-white">{entry.command}</span>
            </div>
            {entry.output && (
              <pre className="text-white/90 mt-1 whitespace-pre-wrap font-mono text-sm">
                {entry.output}
              </pre>
            )}
          </div>
        ))}
        
        {/* Current command input */}
        <div className="flex items-center mt-2">
          <span className="text-green-400 select-none">
            {promptUser}@{promptMachine}:{currentPath}#&nbsp;
          </span>
          <input
            ref={inputRef}
            type={isPasswordMode ? "password" : "text"}
            value={isPasswordMode ? '●'.repeat(currentCommand.length) : currentCommand}
            onChange={(e) => {
              if (isPasswordMode) {
                // Im Passwort-Modus: aktuelles Command direkt setzen
                const newLength = e.target.value.length
                const oldLength = currentCommand.length
                
                if (newLength > oldLength) {
                  // Zeichen hinzugefügt
                  setCurrentCommand(currentCommand + e.target.value.slice(-1))
                } else if (newLength < oldLength) {
                  // Zeichen gelöscht
                  setCurrentCommand(currentCommand.slice(0, newLength))
                }
              } else {
                setCurrentCommand(e.target.value)
              }
            }}
            onKeyDown={handleKeyDown}
            className="bg-transparent text-white outline-none flex-1 font-mono"
            placeholder={isPasswordMode ? "" : ""}
            autoComplete="off"
            spellCheck="false"
          />
          <span className="text-green-400 animate-pulse select-none">█</span>
        </div>
      </div>
      
      {/* Error Dialog beim Schließen-Versuch */}
      {showCloseError && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 rounded-lg">
          <div className="bg-gray-800 border border-red-500/50 rounded-lg p-6 max-w-md mx-4">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <X size={16} className="text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold">Terminal kann nicht geschlossen werden</h3>
                <p className="text-red-400 text-sm">Process läuft noch im Hintergrund</p>
              </div>
            </div>
            <p className="text-white/80 text-sm mb-4">
              Das Terminal kann nicht geschlossen werden, da noch ein aktiver Prozess läuft. 
              Verwende das Minimieren-Symbol oder warte bis der Prozess beendet ist.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowCloseError(false)}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded text-sm transition-colors"
              >
                OK
              </button>
              <button
                onClick={() => {
                  setIsMinimized(true)
                  setShowCloseError(false)
                }}
                className="px-4 py-2 bg-yellow-600 hover:bg-yellow-500 text-white rounded text-sm transition-colors"
              >
                Minimieren
              </button>
            </div>
          </div>
        </div>
      )}

      {isFullscreen && (
        <div className="pointer-events-none fixed inset-0 -z-10" />
      )}
    </div>
  )

  return isFullscreen ? createPortal(content, document.body) : content
}

export default Terminal

// helper functions and simulations below
