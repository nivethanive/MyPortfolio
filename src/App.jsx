import React, { useState, useEffect } from 'react';
import { Mail, Github, Linkedin, Code, User, Briefcase, ChevronUp } from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const sections = ['about', 'projects', 'skills', 'contact'];
      let newActiveSection = 'about';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition + window.innerHeight / 2) {
          newActiveSection = section;
        }
      }
      setActiveSection(newActiveSection);
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const projects = [
    {
      name: "Udemy-Clone",
      description: "A This is a static clone of the Udemy homepage, built entirely with HTML and CSS. It showcases my ability to recreate professional layouts using semantic markup and responsive styling. The design includes A fully structured navigation bar with dropdown - style elements.A hero section featuring promotional content and call - to - action buttons.Multiple course cards arranged in a grid layout.A clean footer with links and branding elements.This project highlights my front - end skills in layout design, spacing, typography, and visual hierarchy — all without using JavaScript or frameworks.It’s a great example of how much can be achieved with just HTML and CSS",

     link: "https://nivethanive.github.io/UdemyClone/",
     tags: ["HTML", "CSS"]
},
  {
    name: "Tripadvisor",
    description: "This is a static replica of the Tripadvisor homepage, built using pure HTML and CSS. The project demonstrates my ability to recreate complex, content-rich layouts with attention to detail and responsive design principles. Key features include:A structured navigation bar with logo, search, and menu elements.A visually engaging hero section with travel imagery and call-to-action buttons. Multiple destination cards arranged in a clean, scrollable layout.A well-organized footer with links and branding.This clone highlights my front-end skills in layout composition, flex/grid usage, and styling consistency — all without JavaScript or frameworks.",
    link: "https://nivethanive.github.io/Tripadvisor-Clone/",
    tags: ["HTML","CSS"]
  },
  {
    name: " Student Registration Form",
    description: "This project is a clean and responsive student registration form built using HTML and CSS. It demonstrates my ability to structure form elements semantically and style them for clarity and usability. Key features include:Input fields for name, email, phone number, and address.Dropdown menus and radio buttons for selecting gender and course preferences.A well-aligned submit button with hover effects.Organized layout using flexbox for a smooth user experience.This form showcases my understanding of form validation structure, accessibility basics, and layout styling — all without JavaScript. It’s a solid example of how to build functional UI components using just front-end fundamentals.",
    link: "https://nivethanive.github.io/Student-form/",
    tags: ["HTML","CSS"]
  },
  {
    name: " Greenden",
    description: "The Greenden landing page is a sleek and responsive website built using HTML and Tailwind CSS, designed to showcase a modern plant shop. It features a clean hero section with bold typography and call-to-action buttons, followed by a well-structured product display using Tailwind’s grid and flex utilities. The layout is fully responsive, with smooth hover effects and consistent spacing that give the site a polished, professional look. This project highlights my ability to use utility-first styling to build visually appealing and scalable designs, demonstrating both creativity and technical fluency with Tailwind CSS.",
    link: "https://nivethanive.github.io/Greenden-Tailwind/",
    tags: ["HTML","Tailwind CSS"]
  },
  {
    name: "Nostra Clothing",
    description: "The Nostra Clothing website is a sleek and modern fashion landing page built using HTML and CSS. Designed to showcase a trendy clothing brand, the layout features a bold hero section with promotional messaging, a clean navigation bar, and a curated product display. The design emphasizes minimalism and visual hierarchy, with well-balanced typography and spacing that reflect a professional brand aesthetic. This project highlights my ability to create visually appealing, responsive layouts tailored for fashion and e-commerce, using only front-end fundamentals.",
    link: "https://nivethanive.github.io/NostraClothing/",
    tags: ["HTML","Tailwind CSS","JavaScript"]
  },
  {
    name: "Apple-Clone ",
    description: "The Apple React Clone is a sleek, responsive website built using React.js, designed to replicate the look and feel of Apple’s official homepage. This project showcases my ability to build dynamic, component-based UIs with clean structure and reusable code. It features a modern hero section, product highlights, and smooth scrolling effects — all styled to reflect Apple’s minimalist aesthetic. By leveraging React’s modular architecture, I created a scalable layout that’s easy to maintain and extend. This project demonstrates my front-end proficiency and attention to design detail using real-world brand inspiration.",
    link: "https://apple-react-murex.vercel.app/",
    tags: ["HTML","Tailwind CSS","React js","vite"]
  },
  {
    name: "Task Manager",
    description: "The Task Manager App is a responsive and interactive web application built using React.js. It allows users to add, edit, and delete tasks in a clean, user-friendly interface. The design features dynamic task handling, intuitive layout, and smooth user interactions — all powered by React’s component-based architecture and state management. This project highlights my ability to build functional front-end applications with real-time interactivity and thoughtful UI design.",
    link: "https://task-manager-rouge-nine-23.vercel.app/",
    tags: ["HTML","Tailwind CSS","React js","vite"]
  },
  {
    name: "Movie App",
    description: "The Movie App is a responsive and visually appealing web application built using React.js. It allows users to browse a curated list of movies with clean card layouts, dynamic rendering, and smooth navigation. The interface is designed to be intuitive and user-friendly, showcasing movie posters, titles, and brief details in a grid format. This project highlights my ability to work with components, props, and state management in React to build interactive front-end experiences. It’s a great example of how I combine design and functionality to create engaging media-focused applications.",
    link: "https://movie-app-rho-one-90.vercel.app/",
    tags: ["HTML","Tailwind CSS","React js","vite"]
  },
  {
    name: "Weather App",
    description: "The Weather App is a sleek and responsive web application built using React.js. It displays real-time weather information for selected cities with a clean, user-friendly interface. The design features a dynamic layout that updates based on user input, showcasing temperature, weather conditions, and location details. This project highlights my ability to work with components, props, and state in React to build interactive and visually appealing applications. It’s a great example of how I combine functionality and design to deliver useful, everyday tools through front-end development.",
    link: "https://weather-app-gules-five-55.vercel.app/",
    tags: ["HTML","Tailwind CSS","React js","vite"]
  },
  {
    name: "Simple Login/SignUp",
    description: "The Login/Signup App is a full-stack authentication system built using React.js for the front end and Node.js with Express for the backend. It allows users to securely register and log in with form validation and dynamic feedback. The frontend features a clean, responsive UI with React components, while the backend handles user data, routes, and authentication logic. This project demonstrates my ability to build real-world applications with front-to-back integration, showcasing both my UI design skills and backend development capabilities.",
    link: "https://react-node-login.vercel.app/",
    tags: ["HTML","Tailwind CSS","React js","vite","Node js"]
  },
  {
    name: "BulkMail App",
    description: "The Bulk Mail App is a full-stack web application built using React.js for the frontend and Node.js with Express for the backend, integrated with Nodemailer for email delivery. It allows users to compose messages and send them to multiple recipients efficiently through a clean, responsive interface. The frontend handles user input and message formatting, while the backend processes the email logic and dispatches messages using Nodemailer. This project showcases my ability to build practical, real-world applications with complete front-to-back functionality, combining dynamic UI design with server-side logic and external service integration.",
    link: "https://bulkmail-frontend-tau.vercel.app/",
    tags: ["HTML","Tailwind CSS","React js","vite","Node js"]
  },
  {
    name: "Electro Cart",
    description: "",
    link: "",
    tags: ["HTML","Tailwind CSS","React js","vite"]
  },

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

return (
  <div className="bg-slate-50 text-slate-800 font-inter">
    {/* Navbar */}
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-2xl font-bold text-indigo-600">My Portfolio</div>
        <div className="hidden md:flex space-x-6">
          <button onClick={() => scrollToSection('about')} className={`nav-link ${activeSection === 'about' ? 'active-nav' : ''}`}>About</button>
          <button onClick={() => scrollToSection('projects')} className={`nav-link ${activeSection === 'projects' ? 'active-nav' : ''}`}>Projects</button>
          <button onClick={() => scrollToSection('skills')} className={`nav-link ${activeSection === 'skills' ? 'active-nav' : ''}`}>Skills</button>
          <button onClick={() => scrollToSection('contact')} className={`nav-link ${activeSection === 'contact' ? 'active-nav' : ''}`}>Contact</button>
        </div>
      </div>
    </nav>

    {/* Main Content */}
    <main className="container mx-auto px-4 pt-16">
      {/* Hero & About Section */}
      <section id="about" className="py-20 md:py-32 min-h-screen flex items-center">
        <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-12 max-w-5xl mx-auto text-center md:text-left">
          <div className="flex-shrink-0">
            <img src="https://placehold.co/200x200/5eead4/111827?text=Profile" alt="Profile" className="w-40 h-40 md:w-56 md:h-56 rounded-full border-4 border-indigo-600 object-cover" />
          </div>
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
              Hello, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Nivetha</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-6 max-w-2xl mx-auto">
              A passionate web developer with hands-on experience in the MERN stack (MongoDB, Express.js, React.js, Node.js). I thrive on turning ideas into interactive, user-friendly web experiences. My foundation in HTML, CSS, Tailwind CSS, and JavaScript allows me to build clean, responsive interfaces, while my backend skills in Node.js and Express help me create robust, scalable applications.
              Whether it’s crafting sleek front-end designs or building full-stack solutions, I love blending creativity with code to bring digital projects to life. I’m always exploring new tools, refining my skills, and pushing the boundaries of what I can build.



            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              <a href="#contact" onClick={() => scrollToSection('contact')} className="btn-primary">
                <Mail className="w-5 h-5 mr-2" />
                Contact Me
              </a>
              <a href="#projects" onClick={() => scrollToSection('projects')} className="btn-secondary">
                <Briefcase className="w-5 h-5 mr-2" />
                My Work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32">
        <h2 className="section-title">Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-200">
              <h3 className="text-2xl font-semibold text-indigo-600 mb-2">{project.name}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="bg-slate-200 text-indigo-600 text-xs font-medium px-2.5 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
              <a href={project.link} className="inline-flex items-center text-indigo-600 hover:text-purple-600 transition-colors">
                View Project
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-32">
        <h2 className="section-title">Skills</h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {skills.map((skill, index) => (
            <div key={index} className="flex flex-col items-center p-4 bg-white rounded-lg shadow-md w-28 h-28 hover:bg-slate-100 transition-colors duration-300">
              <img src={skill.icon} alt={skill.name} className="w-12 h-12 mb-2" />
              <span className="text-sm font-medium">{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32">
        <h2 className="section-title">Get In Touch</h2>
        <div className="flex flex-col items-center text-center">
          <p className="text-xl text-slate-600 mb-8 max-w-2xl">
            I'm currently open to new opportunities. Feel free to reach out to me via email or connect with me on social media.
          </p>
          <div className="flex space-x-6">
            <a href="nivethapanneertpt@gmail.com" className="icon-link">
              <Mail className="w-6 h-6" />
              <span className="sr-only">Email</span>
            </a>
            <a href="https://github.com/nivethanive" className="icon-link">
              <Github className="w-6 h-6" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="www.linkedin.com/in/nivethapanneerselvam" className="icon-link">
              <Linkedin className="w-6 h-6" />
              <span className="sr-only">LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-500 border-t border-slate-200">
        <p>&copy; {new Date().getFullYear()} Nivetha. All rights reserved.</p>
      </footer>
    </main>

    {/* Scroll to top button */}
    <button
      onClick={() => scrollToSection('about')}
      className={`fixed bottom-6 right-6 p-3 bg-indigo-600 text-white rounded-full shadow-lg transition-all duration-300 ${isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      aria-label="Scroll to top"
    >
      <ChevronUp className="w-6 h-6" />
    </button>

    {/* Global Styles */}
    <style>
      {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
          
          body {
            font-family: 'Inter', sans-serif;
            background-color: #f8fafc;
          }
          .section-title {
            @apply text-4xl md:text-5xl font-bold mb-12 text-center text-indigo-600;
          }
          .nav-link {
            @apply text-slate-600 hover:text-indigo-600 transition-colors duration-200 cursor-pointer;
          }
          .active-nav {
            @apply text-indigo-600 font-bold;
          }
          .btn-primary {
            @apply inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors duration-200 transform hover:scale-105;
          }
          .btn-secondary {
            @apply inline-flex items-center justify-center px-6 py-3 border border-indigo-600 text-base font-medium rounded-full text-indigo-600 hover:bg-indigo-600 hover:text-white transition-colors duration-200 transform hover:scale-105;
          }
          .icon-link {
            @apply p-4 bg-slate-100 rounded-full text-slate-500 hover:text-indigo-600 hover:bg-slate-200 transition-colors duration-200;
          }
        `}
    </style>
  </div>
);
};

export default App;
