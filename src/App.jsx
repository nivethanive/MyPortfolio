import React, { useState, useEffect, useCallback } from 'react';
import { Mail, Github, Linkedin, Briefcase, ChevronUp, Menu, X, Download, Zap } from 'lucide-react';

// --- CONFIGURATION DATA ---
const RESUME_URL = "#"; 
const navItems = ['about', 'projects', 'skills', 'contact'];

const personalInfo = {
  name: "Nivetha Panneerselvam",
  email: "nivethapanneertpt@gmail.com",
  linkedin: "https://www.linkedin.com/in/nivethapanneerselvam",
  github: "https://github.com/nivethanive",
};

const projects = [
  { name: "Udemy-Clone", description: "A static clone of the Udemy homepage built with HTML and CSS...", link: "https://nivethanive.github.io/UdemyClone/", tags: ["HTML", "CSS"], image: "https://i.postimg.cc/gJ2Ykv2r/Screenshot-2025-10-06-150819.png" },
  { name: "Tripadvisor", description: "A static replica of Tripadvisor homepage using HTML and CSS...", link: "https://nivethanive.github.io/Tripadvisor-Clone/", tags: ["HTML","CSS"], image: "https://i.postimg.cc/zXXPt0PP/Screenshot-2025-10-07-182410.png" },
  { name: "Student Registration Form", description: "A clean and responsive student registration form using HTML and CSS...", link: "https://nivethanive.github.io/Student-form/", tags: ["HTML","CSS"], image: "https://i.postimg.cc/tgH3fgCr/Screenshot-2025-10-07-182540.png" },
  { name: "Greenden", description: "A responsive landing page for a plant shop built with HTML and Tailwind CSS...", link: "https://nivethanive.github.io/Greenden-Tailwind/", tags: ["HTML","Tailwind CSS"], image: "https://i.postimg.cc/YCx65HGq/Screenshot-2025-10-07-182723.png" },
  { name: "Nostra Clothing", description: "A modern fashion landing page using HTML, CSS, and Tailwind...", link: "https://nivethanive.github.io/NostraClothing/", tags: ["HTML","Tailwind CSS","JavaScript"], image: "https://i.postimg.cc/V6tdcqGC/Screenshot-2025-10-07-182824.png" },
  { name: "Apple-Clone", description: "A responsive React.js clone of Apple’s homepage...", link: "https://apple-react-murex.vercel.app/", tags: ["HTML","Tailwind CSS","React js","vite"], image: "https://i.postimg.cc/HkKYsJy1/Screenshot-2025-10-07-182929.png" },
  { name: "Task Manager", description: "A React.js task management app with add, edit, delete functionality...", link: "https://task-manager-rouge-nine-23.vercel.app/", tags: ["HTML","Tailwind CSS","React js","vite"], image: "https://i.postimg.cc/J7T9WfXK/Screenshot-2025-10-07-183128.png" },
  { name: "Movie App", description: "A responsive React.js application to browse movies...", link: "https://movie-app-rho-one-90.vercel.app/", tags: ["HTML","Tailwind CSS","React js","vite"], image: "https://i.postimg.cc/d0vWC6dj/Screenshot-2025-10-07-183226.png" },
  { name: "Weather App", description: "A React.js app displaying real-time weather info...", link: "https://weather-app-gules-five-55.vercel.app/", tags: ["HTML","Tailwind CSS","React js","vite"], image: "https://i.postimg.cc/7Ppj6gBf/Screenshot-2025-10-07-183341.png" },
  { name: "Simple Login/SignUp", description: "A full-stack authentication system using React.js and Node.js/Express...", link: "https://react-node-login.vercel.app/", tags: ["HTML","Tailwind CSS","React js","vite","Node js"], image: "https://i.postimg.cc/Y9LbKPBD/Screenshot-2025-10-07-183443.png" },
  { name: "BulkMail App", description: "A full-stack app for sending bulk emails using React.js, Node.js/Express, and Nodemailer...", link: "https://bulkmail-frontend-tau.vercel.app/", tags: ["HTML","Tailwind CSS","React js","vite","Node js"], image: "https://i.postimg.cc/vHbL3TDY/Screenshot-2025-10-07-183536.png" },
  { name: "Electro Cart", description: "A full-stack e-commerce platform using React.js and Node.js/Express...", link: "https://electro-cart-frontend.vercel.app/", tags: ["HTML","Tailwind CSS","React js","vite","Node js"], image: "https://i.postimg.cc/m2g1PHt1/Screenshot-2025-10-07-183623.png" },
];

const skills = [
  { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
];

// --- Helper Functions ---
const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};



const NavLink = ({ id, activeSection, onClick, label, closeMenu }) => (
  <button 
    onClick={() => { onClick(id); if (closeMenu) closeMenu(); }} 
    className={`nav-link ${activeSection === id ? 'active-nav' : ''}`}
  >
    {label}
  </button>
);

const Header = ({ activeSection, isScrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/90 backdrop-blur-md shadow-2xl shadow-cyan-900/50' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-cyan-400">Nivetha</div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6">
          {navItems.map(item => (
            <NavLink key={item} id={item} activeSection={activeSection} onClick={scrollToSection} label={item.charAt(0).toUpperCase() + item.slice(1)} />
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={toggleMenu} className="md:hidden text-cyan-400 p-2">
          {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${isMenuOpen ? 'max-h-screen opacity-100 py-4 border-t border-gray-800' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col space-y-3 px-4 text-center">
          {navItems.map(item => (
            <NavLink 
              key={item} 
              id={item} 
              activeSection={activeSection} 
              onClick={scrollToSection} 
              closeMenu={closeMenu}
              label={item.charAt(0).toUpperCase() + item.slice(1)} 
            />
          ))}
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section id="about" className="py-20 md:py-32 min-h-screen flex items-center">
    <div className="flex flex-col md:flex-row items-center justify-center space-y-10 md:space-y-0 md:space-x-16 max-w-6xl mx-auto text-center md:text-left">
      <div className="flex-shrink-0">
        <img 
          src="https://placehold.co/250x250/2563EB/ffffff?text=NP" 
          alt="Profile" 
          className="w-56 h-56 rounded-full border-4 border-cyan-400 object-cover shadow-2xl shadow-cyan-500/30" 
        />
      </div>
      <div className="max-w-xl">
        {/* New Status Badge */}
        <div className="inline-flex items-center text-sm font-semibold mb-6 px-4 py-2 rounded-full bg-emerald-900 text-emerald-300 border border-emerald-500 shadow-lg status-badge">
            <Zap className="w-4 h-4 mr-2 animate-pulse" />
            Actively Seeking New Opportunities
        </div>

        <h1 className="text-5xl md:text-8xl font-extrabold mb-4 leading-tight">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Nivetha</span>
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-400 mb-6">Full-Stack MERN Developer</h2>
        <p className="text-lg md:text-xl text-gray-300 mb-8">
          I specialize in building robust, high-performance web applications using the MERN stack. I transform complex ideas into intuitive, scalable, and beautifully crafted digital experiences. I thrive on blending creativity with code to bring digital projects to life.
        </p>
        
        {/* Resume Button & CTAs */}
        <div className="flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <Download className="w-5 h-5 mr-2" />
            Download Resume
          </a>
          <button onClick={() => scrollToSection('contact')} className="btn-secondary">
            <Mail className="w-5 h-5 mr-2" />
            Get in Touch
          </button>
        </div>
      </div>
    </div>
  </section>
);

const ProjectCard = ({ project }) => (
  <div className="project-card">
    <a href={project.link} target="_blank" rel="noopener noreferrer" className="block">
      <img 
        src={project.image} 
        alt={`Cover for ${project.name}`} 
        // Added fallback for images that might not load
        onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/600x240/1f2937/d1d5db?text=Project+Image+Error`; }}
        className="w-full h-40 object-cover rounded-t-xl mb-4 border-b-4 border-cyan-500/50 transition-transform duration-300 hover:scale-[1.01]" 
      />
    </a>
    <div className="px-6 pb-6">
      <h3 className="text-2xl font-semibold text-cyan-400 mb-2">{project.name}</h3>
      <p className="text-gray-300 mb-4 text-sm">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag, tagIndex) => (
          <span key={tagIndex} className="bg-gray-700 text-cyan-400 text-xs font-medium px-3 py-1 rounded-full shadow-md">{tag}</span>
        ))}
      </div>
      <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-cyan-400 hover:text-blue-500 transition-colors font-medium border-b border-cyan-400 hover:border-blue-500">
        Live Demo
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>
  </div>
);

const ContactDetails = ({ info }) => (
  <div className="max-w-xl mx-auto p-8 bg-gray-800 rounded-xl shadow-2xl border border-gray-700">
    <h3 className="text-3xl font-semibold text-cyan-400 mb-4 text-center">Let's Connect</h3>
    <p className="text-gray-400 mb-8 text-center">
      I'm actively seeking full-stack and front-end development roles. Feel free to reach out directly!
    </p>
    
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Mail className="w-6 h-6 text-cyan-400 flex-shrink-0" />
        <span className="text-lg text-gray-300 font-medium w-24">Email:</span>
        <a href={`mailto:${info.email}`} className="text-lg text-gray-100 hover:text-cyan-400 transition-colors break-all">{info.email}</a>
      </div>

      <div className="flex items-center space-x-4">
        <Linkedin className="w-6 h-6 text-cyan-400 flex-shrink-0" />
        <span className="text-lg text-gray-300 font-medium w-24">LinkedIn:</span>
        <a href={info.linkedin} target="_blank" rel="noopener noreferrer" className="text-lg text-gray-100 hover:text-cyan-400 transition-colors break-all">My Profile</a>
      </div>
      
      <div className="flex items-center space-x-4">
        <Github className="w-6 h-6 text-cyan-400 flex-shrink-0" />
        <span className="text-lg text-gray-300 font-medium w-24">GitHub:</span>
        <a href={info.github} target="_blank" rel="noopener noreferrer" className="text-lg text-gray-100 hover:text-cyan-400 transition-colors break-all">My Repos</a>
      </div>

      <div className="text-center pt-4 border-t border-gray-700 mt-6">
         <p className="text-2xl font-bold text-gray-200 mt-4">{info.name}</p>
      </div>
    </div>
  </div>
);

// --- Main App Component ---

const App = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll listener logic using useCallback to optimize and define active section
  const handleScroll = useCallback(() => {
    const scrollPosition = window.scrollY;
    const sections = navItems;
    let newActiveSection = 'about';
    
    // Determine active section based on scroll position 
    for (const section of sections) {
      const element = document.getElementById(section);
      if (element && element.offsetTop <= scrollPosition + window.innerHeight / 2) {
        newActiveSection = section;
      }
    }
    
    setActiveSection(newActiveSection);
    setIsScrolled(window.scrollY > 100);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <div className="bg-gray-900 text-gray-100 font-inter min-h-screen">
      
      {/* 1. Header with Mobile Menu (Responsive Navbar) */}
      <Header activeSection={activeSection} isScrolled={isScrolled} />

      {/* Main Content */}
      <main className="container mx-auto px-4 pt-20">
        
        {/* 2. Hero Section (Includes 'Actively Seeking' status) */}
        <Hero />

        {/* Projects Section */}
        <section id="projects" className="py-20 md:py-32">
          <h2 className="section-title">Showcase of Work</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 md:py-32">
          <h2 className="section-title">Technical Skills</h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {skills.map((skill, index) => (
              <div key={index} className="skill-icon-card">
                <img src={skill.icon} alt={skill.name} className="w-14 h-14 mb-2 filter drop-shadow-lg" />
                <span className="text-sm font-medium text-gray-200">{skill.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section - Now displaying static info */}
        <section id="contact" className="py-20 md:py-32">
          <h2 className="section-title">Connect With Me</h2>
          <ContactDetails info={personalInfo} />
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-sm text-gray-500 border-t border-gray-800">
          <p>&copy; {new Date().getFullYear()} Nivetha. Built with React & Tailwind CSS.</p>
        </footer>
      </main>

      {/* Scroll to top button */}
      <button
        onClick={() => scrollToSection('about')}
        className={`fixed bottom-6 right-6 p-4 bg-cyan-500 text-gray-900 rounded-full shadow-xl transition-all duration-300 transform hover:scale-110 ${isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        aria-label="Scroll to top"
      >
        <ChevronUp className="w-6 h-6" />
      </button>

      {/* Global Styles & Animations */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');
          
          /* Custom pulse animation for the status badge */
          @keyframes pulse-emerald {
            0%, 100% {
              box-shadow: 0 0 0 0 rgba(52, 211, 163, 0.7); /* emerald-400 */
            }
            50% {
              box-shadow: 0 0 0 10px rgba(52, 211, 163, 0);
            }
          }

          .status-badge {
            animation: pulse-emerald 2s infinite cubic-bezier(0.4, 0, 0.6, 1);
          }

          body {
            font-family: 'Inter', sans-serif;
            background-color: #111827; /* gray-900 */
          }
          .section-title {
            @apply text-4xl md:text-5xl font-extrabold mb-16 text-center text-cyan-400 tracking-wider;
          }
          .nav-link {
            @apply text-gray-300 hover:text-cyan-400 transition-colors duration-200 cursor-pointer text-base font-medium;
          }
          .active-nav {
            /* Scroll-based highlight effect */
            @apply text-cyan-400 font-bold border-b-2 border-cyan-400 pb-1;
          }
          .btn-primary {
            @apply inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-xl shadow-lg text-gray-900 bg-cyan-400 hover:bg-cyan-300 transition-all duration-300 transform hover:scale-105;
          }
          .btn-secondary {
            @apply inline-flex items-center justify-center px-8 py-4 border-2 border-cyan-400 text-lg font-bold rounded-xl text-cyan-400 hover:bg-cyan-400 hover:text-gray-900 transition-all duration-300 transform hover:scale-105;
          }
          .icon-link {
            @apply p-4 bg-gray-800 rounded-full text-gray-400 hover:text-cyan-400 hover:bg-gray-700 transition-colors duration-300 shadow-md;
          }
          .project-card {
             @apply bg-gray-800 rounded-xl shadow-xl hover:shadow-cyan-500/20 transition-all duration-300 border border-gray-700 hover:border-cyan-500 overflow-hidden;
          }
          .skill-icon-card {
            @apply flex flex-col items-center justify-center p-6 bg-gray-800 rounded-xl shadow-xl w-32 h-32 hover:bg-gray-700 transition-colors duration-300 border border-gray-700;
          }
        `}
      </style>
    </div>
  );
};

export default App;
