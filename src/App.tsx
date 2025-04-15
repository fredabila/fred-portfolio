import React, { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code, Brain, Palette, Box, Radio, Scale, Chrome, BookOpen, Terminal, Gamepad2, BookText, MessageSquare, Code2, Podcast, Book, Video, Phone } from 'lucide-react';
import ProjectCard from './components/ProjectCard';
import SkillCard from './components/SkillCard';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking a link
  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const projects = {
    ai: [
      { 
        name: 'BuzzChat', 
        description: 'AI-powered social networking platform', 
        icon: <Brain size={24} />,
        url:'https://live.buzzchat.site' 
      },
      { 
        name: 'BApps IDE', 
        description: 'An AI web based IDE that allows users to build interactive web apps.', 
        icon: <Code2 size={24} />,
        url: 'https://ide.buzzchat.site' 
      },
      { 
        name: 'SocialCue', 
        description: 'Platform to enhance online conversations by managing, analyzing messages and generating AI conversation topics.', 
        icon: <MessageSquare size={24} />,
        url: 'https://socialcue.lema-lema.com' 
      },
      { 
        name: 'Unspoken', 
        description: 'An upcoming podcast focused on male mental health challenges in collaboration with Ember AI chatbot.', 
        icon: <Podcast size={24} />,
        url: 'https://unspoken.pbyember.buzzchat.site' 
      },
      { 
        name: 'Legalyze', 
        description: 'AI-powered legal case simulations for law students', 
        icon: <Scale size={24} />,
        url:'https://legalyze.app' 
      },
      { 
        name: 'Bereavemently', 
        description: 'AI grief support agent', 
        icon: <Brain size={24} />,
        url:'https://bereaemently.ai' 
      }
    ],
    tech: [
      { 
        name: 'Twilight', 
        description: 'A video sharing platform built on AT protocol', 
        icon: <Video size={24} />,
        url: 'https://twilight.lema-lema.com'
      },
      { 
        name: 'StudyGraph', 
        description: 'A learning management platform for university students to build learning potential and manage activities.', 
        icon: <BookText size={24} />,
        url: 'https://studygraph.lema-lema.com'
      },
      { 
        name: 'MiniForge', 
        description: 'A mini game AI dev studio and marketplace for creating games with frameworks like PhaserJS, P5JS, Excalibur, etc.', 
        icon: <Gamepad2 size={24} />,
        url: 'https://miniforge.lema-lema.com'
      },
      { 
        name: 'Daily Gh Buzz', 
        description: 'E-commerce platform (discontinued)', 
        icon: <Box size={24} /> 
      },
      { 
        name: 'Scamalert', 
        description: 'Platform helping users avert scams', 
        icon: <Code size={24} />,
        url: 'https://scamalert.buzzchat.site'
      },
      { 
        name: 'YOARadio', 
        description: 'Church-based radio stream application', 
        icon: <Radio size={24} /> 
      }
    ],
    tools: [
      { 
        name: 'Lema', 
        description: 'Chrome extension for automating web tasks', 
        icon: <Chrome size={24} />,
        url:'https://lema-lema.com'
      },
      { 
        name: 'Cmind Quiz Helper', 
        description: 'Chrome extension for quiz assistance', 
        icon: <Chrome size={24} />,
        url:'https://chromewebstore.google.com/detail/cmind-quiz-helper/dgepfbhldbkaocbpcdjdnemkdaidboeo?hl=en&pli=1' 
      },
      { 
        name: 'Creative Minds Think Alike', 
        description: 'Creative tools platform', 
        icon: <Palette size={24} />,
        url:'https://cmind.buzzchat.site'
      }
    ],
    creative: [
      {
        name: 'You Are Worth It',
        description: 'A motivational book aimed at inspiring readers to recognize their self-worth and embrace their journey of personal growth.',
        icon: <Book size={24} />,
        url: 'https://www.amazon.com/dp/B0DWXXQCN6'
      }
    ]
  };

  const skills = [
    { name: 'AI Development', icon: <Brain size={24} /> },
    { name: 'Software Development', icon: <Code size={24} /> },
    { name: '3D Modeling', icon: <Box size={24} /> },
    { name: 'Graphic Design', icon: <Palette size={24} /> },
    { name: 'Startup Leadership', icon: <BookOpen size={24} /> },
    { name: 'Author & Writer', icon: <Book size={24} /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-gray-700 to-gray-800 tech-lines matrix-bg">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'glass-effect animate-pulse-glow' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 hover-trigger">
            <Terminal size={32} className="text-blue-400 animate-pulse" />
            <span className="text-xl md:text-2xl font-bold text-gradient animate-cyber-glow">
              Frederick.dev
            </span>
            <div className="hover-target absolute left-0 top-full mt-2 p-2 glass-effect rounded-lg text-sm">
              Digital Builder & Developer
            </div>
          </div>
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white hover:text-blue-400 transition-colors glass-effect rounded-lg"
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
              />
            </svg>
          </button>
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="nav-link text-lg">About</a>
            <a href="#skills" className="nav-link text-lg">Skills</a>
            <a href="#projects" className="nav-link text-lg">Projects</a>
            <a href="#story" className="nav-link text-lg">My Story</a>
            <a href="#contact" className="nav-link text-lg">Contact</a>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <div className={`md:hidden absolute w-full left-0 top-full glass-effect backdrop-blur-lg transition-all duration-300 ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <a href="#about" onClick={handleNavClick} className="nav-link text-lg py-2">About</a>
            <a href="#skills" onClick={handleNavClick} className="nav-link text-lg py-2">Skills</a>
            <a href="#projects" onClick={handleNavClick} className="nav-link text-lg py-2">Projects</a>
            <a href="#story" onClick={handleNavClick} className="nav-link text-lg py-2">My Story</a>
            <a href="#contact" onClick={handleNavClick} className="nav-link text-lg py-2">Contact</a>
          </div>
        </div>
      </nav>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 p-3 glass-effect rounded-full hover:scale-110 transition-all duration-300 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent animate-pulse"></div>
        <div className="container mx-auto px-4 py-20 flex flex-col items-center text-center z-10">
          <div className="relative animate-float hover-trigger">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
            <img
              src="https://i.ibb.co/wrPzY3WL/IMG-0076.jpg"
              alt="Frederick Abila"
               className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/20 shadow-2xl tech-border object-cover"
            />
            <div className="hover-target absolute left-1/2 -translate-x-1/2 top-full mt-4 p-3 glass-effect rounded-lg text-sm whitespace-nowrap">
              👋 Hi, I'm Frederick!
            </div>
          </div>
          <h1 className="text-3xl md:text-6xl font-bold mt-8 mb-4">
            <span className="tech-text" data-text="Frederick Abila">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
                Frederick Abila
              </span>
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white mb-8 max-w-2xl animate-float">
            Digital Builder & AI Developer | Started at 14, Building the Future at 20
          </p>
          {/* Social Links */}
          <div className="flex items-center justify-center gap-8 mt-6">
            <a 
              href="https://github.com/fredabila" 
              className="group flex flex-col items-center justify-center hover-trigger"
            >
              <div className="p-3 glass-effect rounded-lg group-hover:scale-110 transition-transform">
                <Github className="w-6 h-6 md:w-7 md:h-7 text-blue-400 group-hover:text-blue-300" />
              </div>
              <span className="hover-target absolute -bottom-8 left-1/2 -translate-x-1/2 glass-effect p-1 px-3 rounded text-sm whitespace-nowrap">
                GitHub
              </span>
            </a>
            <a 
              href="https://linkedin.com/in/frederickabila" 
              className="group flex flex-col items-center justify-center hover-trigger"
            >
              <div className="p-3 glass-effect rounded-lg group-hover:scale-110 transition-transform">
                <Linkedin className="w-6 h-6 md:w-7 md:h-7 text-blue-400 group-hover:text-blue-300" />
              </div>
              <span className="hover-target absolute -bottom-8 left-1/2 -translate-x-1/2 glass-effect p-1 px-3 rounded text-sm whitespace-nowrap">
                LinkedIn
              </span>
            </a>
            <a 
              href="mailto:frederick@buzzchat.site" 
              className="group flex flex-col items-center justify-center hover-trigger"
            >
              <div className="p-3 glass-effect rounded-lg group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6 md:w-7 md:h-7 text-blue-400 group-hover:text-blue-300" />
              </div>
              <span className="hover-target absolute -bottom-8 left-1/2 -translate-x-1/2 glass-effect p-1 px-3 rounded text-sm whitespace-nowrap">
                Email
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="relative py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold mb-8 text-center">
            <span className="tech-text" data-text="About Me">
              <span className="text-gradient">About Me</span>
            </span>
          </h2>
          <div className="max-w-3xl mx-auto glass-effect p-6 md:p-8 rounded-2xl tech-border shadow-xl shadow-blue-500/10 hover-trigger card-3d-effect elegant-shadow">
            <p className="text-white text-base md:text-lg leading-relaxed mb-4">
              I'm a versatile digital builder with a passion for creating innovative solutions across multiple domains. 
              My coding journey began at 16 on a mobile phone, where I taught myself HTML and worked with early mobile IDEs 
              despite limited resources. That early experience instilled in me resourcefulness, problem-solving skills, 
              and the power of relentless dedication.
            </p>
            <p className="text-white text-base md:text-lg leading-relaxed">
              Now as an AI Innovation Leader, I've spent the last 5 years mastering various digital skills and building 
              products that make a difference. As the founder of Legalyze and BuzzChat, I focus on creating impactful 
              AI solutions in LegalTech and Social Tech. My work spans across different technologies and industries, 
              aiming to enhance people's digital experiences through innovation and creativity.
            </p>
            <div className="hover-target absolute inset-0 flex items-center justify-center bg-black/80 rounded-2xl opacity-0 transition-opacity">
              <p className="text-blue-400 text-xl">5+ Years of Building Digital Solutions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 opacity-50"></div>
        <div className="container mx-auto relative">
          <h2 className="text-2xl md:text-4xl font-bold mb-12 text-center text-gradient animate-cyber-glow">
            Skills & Expertise
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            {skills.map((skill, index) => (
              <SkillCard key={index} {...skill} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold mb-12 text-center">
            <span className="tech-text" data-text="Featured Projects">
              <span className="text-gradient animate-cyber-glow">Featured Projects</span>
            </span>
          </h2>
          
          {/* AI Projects */}
          <div className="mb-16">
            <h3 className="text-xl md:text-2xl font-semibold mb-8 text-blue-400 animate-pulse shine-on-hover elegant-shadow p-2 rounded-lg inline-block">AI & Machine Learning</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {projects.ai.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </div>

          {/* Tech Projects */}
          <div className="mb-16">
            <h3 className="text-xl md:text-2xl font-semibold mb-8 text-purple-400 animate-pulse shine-on-hover elegant-shadow p-2 rounded-lg inline-block">Technology Solutions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {projects.tech.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </div>

          {/* Tools Projects */}
          <div className="mb-16">
            <h3 className="text-xl md:text-2xl font-semibold mb-8 text-green-400 animate-pulse shine-on-hover elegant-shadow p-2 rounded-lg inline-block">Tools & Extensions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {projects.tools.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </div>

          {/* Creative Works */}
          <div>
            <h3 className="text-xl md:text-2xl font-semibold mb-8 text-pink-400 animate-pulse shine-on-hover elegant-shadow p-2 rounded-lg inline-block">Creative Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {projects.creative.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* My Story Section */}
      <section id="story" className="relative py-20 px-4 story-bg">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent animate-pulse opacity-50"></div>
        <div className="container mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold mb-12 text-center">
            <span className="tech-text" data-text="My Story">
              <span className="text-gradient animate-cyber-glow">My Story</span>
            </span>
          </h2>
          <div className="max-w-3xl mx-auto glass-effect p-8 md:p-10 rounded-2xl tech-border shadow-xl shadow-blue-500/10 card-3d-effect elegant-shadow relative">
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 blur-xl opacity-70 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 blur-xl opacity-70 animate-pulse"></div>
            
            <p className="text-white text-base md:text-lg leading-relaxed mb-6 animate-float">
              Hello, my name is Frederick Abila. I'm glad I found you here checking out my portfolio.
            </p>
            <p className="text-white text-base md:text-lg leading-relaxed mb-6">
              A few years back, let's say about 5-6 years ago, I believed I was nothing. Struggling to find a voice and a name. 
              Believing I was that one exception to the phrase "everyone has a gift". 
            </p>
            
            <blockquote className="inspirational-quote text-white text-base md:text-lg italic my-8">
              The journey of a thousand miles begins with a single step.
            </blockquote>
            
            <p className="text-white text-base md:text-lg leading-relaxed mb-6">
              Why am I into tech? Not many people have answers to that but tech liberated me. What would my six year old self want to be? 
              A doctor. Years of manifesting it and ending up in tech.
            </p>
            <div className="my-8 flex justify-center">
              <div className="h-0.5 w-24 bg-gradient-to-r from-blue-400 to-purple-500 opacity-50"></div>
            </div>
            <p className="text-white text-base md:text-lg leading-relaxed mb-6">
              If you knew me personally, you'd know I do not dance, sing or engage in any of that. 
              In search for a talent, I have been through all that. Scraping through every talent possible with a single goal of finding one. 
              That one instant curiosity of how the web worked inspired by a Google search brought me to this stage.
            </p>
            <p className="text-white text-base md:text-lg leading-relaxed mb-6">
              Curiosity drove me to this point, where I'm building applications, innovations and everything else you're seeing in my name. 
              Now I believe my name holds a bit of power, I have become a bit well known and some people even want to get closer to me. 
              Years ago I was that one person you wouldn't pride yourself into getting close because I was literally just a person among 8 billion.
            </p>
            
            <blockquote className="inspirational-quote text-white text-base md:text-lg italic my-8">
              Your curiosity today is building your legacy tomorrow.
            </blockquote>
            
            <p className="text-white text-base md:text-lg leading-relaxed mb-6">
              I'm writing this to encourage you and to advise you at the same time. The term "walking" ever came into place because a step was taken, 
              the term "written" was only because a dot or stroke was attempted, the word "sight" is only possible because there is light, 
              the word "you" is only possible because, yeah you are possible because you are. 
              Possibly everything you see in this world depends on you.
            </p>
            <p className="text-white text-base md:text-lg leading-relaxed font-semibold text-gradient animate-cyber-glow text-center mt-10 mb-2">
              So for my final words, nothing is impossible when there's a YOU factor in it.
            </p>
            <p className="text-white text-base md:text-xl leading-relaxed font-bold text-center text-gradient animate-pulse-glow">
              Keep pushing and keep working.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-8 text-gradient animate-cyber-glow">
            Let's Connect
          </h2>
          <p className="text-white text-base md:text-lg mb-8 animate-float">
            Interested in collaboration or just want to say hi? Feel free to reach out!
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-6">
            <a
              href="mailto:frederick@buzzchat.site"
              className="cyber-button animate-pulse-glow shine-on-hover"
            >
              <Mail className="mr-2" />
              Send Email
            </a>
            <a
              href="https://wa.me/233551580558"
              target="_blank" 
              rel="noopener noreferrer"
              className="cyber-button animate-pulse-glow shine-on-hover bg-gradient-to-r from-green-500/10 to-green-600/10"
            >
              <Phone className="mr-2" />
              WhatsApp Me
            </a>
          </div>

          <div className="flex justify-center gap-6 mt-12">
            <a href="https://github.com/fredabila" className="glass-effect p-3 rounded-lg hover:scale-110 transition-transform shine-on-hover">
              <Github className="w-6 h-6 text-blue-400 hover:text-blue-300" />
            </a>
            <a href="https://linkedin.com/in/frederickabila" className="glass-effect p-3 rounded-lg hover:scale-110 transition-transform shine-on-hover">
              <Linkedin className="w-6 h-6 text-blue-400 hover:text-blue-300" />
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-800">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Frederick Abila. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;