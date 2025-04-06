// Structure for src/App.tsx
import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

// src/components/Header.tsx
import { useState } from 'react';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    <header className="fixed w-full bg-gray-900 text-white z-10">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold">Your Name</h1>
        
        <div className="hidden md:flex items-center space-x-6">
          <a href="#about" className="hover:text-blue-400 transition">About</a>
          <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
          <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
          <a href="#experience" className="hover:text-blue-400 transition">Experience</a>
          <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
        </div>
        
        <button 
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="block w-6 h-0.5 bg-white mb-1"></span>
          <span className="block w-6 h-0.5 bg-white mb-1"></span>
          <span className="block w-6 h-0.5 bg-white"></span>
        </button>
      </div>
      
      {menuOpen && (
        <div className="md:hidden bg-gray-800 p-4">
          <nav className="flex flex-col space-y-4">
            <a href="#about" className="hover:text-blue-400 transition" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#skills" className="hover:text-blue-400 transition" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#projects" className="hover:text-blue-400 transition" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#experience" className="hover:text-blue-400 transition" onClick={() => setMenuOpen(false)}>Experience</a>
            <a href="#contact" className="hover:text-blue-400 transition" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

// src/components/Hero.tsx
const Hero = () => {
  return (
    <section className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Your Name</h1>
        <h2 className="text-2xl md:text-3xl mb-8">AI/ML Engineer & Full Stack Developer</h2>
        <p className="text-xl max-w-2xl mx-auto mb-8">
          Building intelligent systems and full stack applications with a focus on machine learning and AI.
        </p>
        <div className="flex justify-center space-x-4">
          <a href="#projects" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
            View Projects
          </a>
          <a href="#contact" className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-900 transition">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

// src/components/About.tsx
const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/3">
            <div className="rounded-full overflow-hidden w-64 h-64 mx-auto">
              <img src="/api/placeholder/300/300" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="md:w-2/3">
            <p className="text-lg mb-4">
              I'm an AI/ML Engineer and Full Stack Developer with [X] years of experience building intelligent systems and web applications. My expertise spans across machine learning, deep learning, data science, and full stack development.
            </p>
            <p className="text-lg mb-4">
              My technical focus includes developing scalable machine learning models, creating efficient APIs, and building intuitive user interfaces. I'm passionate about [specific area of AI/ML] and applying it to solve real-world problems.
            </p>
            <p className="text-lg mb-4">
              When I'm not coding, I enjoy [your hobbies/interests], and I'm always looking to learn new technologies and methodologies.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-blue-600 transition">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-blue-600 transition">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
                </svg>
              </a>
              <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-blue-600 transition">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

// src/components/Skills.tsx
const Skills = () => {
  const skills = {
    "AI/ML": [
      "Machine Learning",
      "Deep Learning",
      "Neural Networks",
      "Natural Language Processing",
      "Computer Vision",
      "TensorFlow",
      "PyTorch",
      "scikit-learn",
      "Keras"
    ],
    "Data": [
      "Data Analysis",
      "Data Visualization",
      "SQL",
      "NoSQL",
      "Data Pipelines",
      "ETL",
      "Pandas",
      "NumPy",
      "Matplotlib"
    ],
    "Full Stack": [
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "RESTful APIs",
      "GraphQL",
      "MongoDB",
      "PostgreSQL"
    ],
    "DevOps": [
      "Docker",
      "Kubernetes",
      "CI/CD",
      "AWS",
      "GCP",
      "Azure",
      "Git",
      "GitHub Actions",
      "Linux"
    ]
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(skills).map(([category, skillList]) => (
            <div key={category} className="bg-gray-100 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-600">{category}</h3>
              <ul className="space-y-2">
                {skillList.map((skill, index) => (
                  <li key={index} className="flex items-center">
                    <span className="mr-2 text-green-500">✓</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

// src/components/Projects.tsx
const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "AI Image Recognition System",
      description: "Developed a deep learning-based image recognition system capable of identifying objects with 95% accuracy.",
      tech: ["Python", "TensorFlow", "OpenCV", "Flask", "React"],
      image: "/api/placeholder/800/600",
      githubLink: "https://github.com/yourusername/project1",
      demoLink: "https://yourdemositeurl.com"
    },
    {
      id: 2,
      title: "Predictive Analytics Dashboard",
      description: "Created a full-stack application that analyzes time-series data and provides predictive insights with interactive visualizations.",
      tech: ["Python", "PyTorch", "Node.js", "Express", "React", "D3.js"],
      image: "/api/placeholder/800/600",
      githubLink: "https://github.com/yourusername/project2",
      demoLink: null
    },
    {
      id: 3,
      title: "Natural Language Processing API",
      description: "Built a scalable API for sentiment analysis, entity recognition, and text summarization.",
      tech: ["Python", "spaCy", "BERT", "FastAPI", "Docker"],
      image: "/api/placeholder/800/600",
      githubLink: "https://github.com/yourusername/project3",
      demoLink: "https://yourdemositeurl.com"
    },
    {
      id: 4,
      title: "Recommendation Engine",
      description: "Developed a collaborative filtering recommendation system for an e-commerce platform.",
      tech: ["Python", "scikit-learn", "Neo4j", "Node.js", "React"],
      image: "/api/placeholder/800/600",
      githubLink: "https://github.com/yourusername/project4",
      demoLink: null
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg overflow-hidden shadow-lg">
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a 
                    href={project.githubLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 transition flex items-center"
                  >
                    <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path>
                    </svg>
                    Code
                  </a>
                  {project.demoLink && (
                    <a 
                      href={project.demoLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 transition flex items-center"
                    >
                      <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                      </svg>
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

// src/components/Experience.tsx
const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: "Senior AI/ML Engineer",
      company: "TechCorp",
      duration: "2022 - Present",
      description: [
        "Led a team of 5 engineers developing computer vision algorithms for autonomous systems",
        "Implemented and optimized deep learning models resulting in 40% improved accuracy",
        "Designed and maintained CI/CD pipelines for ML model deployment",
        "Collaborated with product teams to integrate AI features into user-facing applications"
      ]
    },
    {
      id: 2,
      role: "Machine Learning Engineer",
      company: "DataSystems Inc.",
      duration: "2020 - 2022",
      description: [
        "Developed and deployed recommendation algorithms increasing user engagement by 25%",
        "Built data processing pipelines handling over 1TB of data daily",
        "Created A/B testing infrastructure for machine learning models",
        "Optimized model performance to reduce inference time by 60%"
      ]
    },
    {
      id: 3,
      role: "Full Stack Developer",
      company: "WebSolutions",
      duration: "2018 - 2020",
      description: [
        "Developed responsive web applications using React and Node.js",
        "Implemented RESTful APIs and GraphQL endpoints for client applications",
        "Integrated third-party APIs and services into applications",
        "Maintained and improved database performance and architecture"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Experience</h2>
        
        <div className="space-y-12">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative pl-8 border-l-2 border-blue-500">
              <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full"></div>
              <div>
                <h3 className="text-xl font-bold">{exp.role}</h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <span>{exp.company}</span>
                  <span className="mx-2">•</span>
                  <span>{exp.duration}</span>
                </div>
                <ul className="space-y-2 list-disc pl-5">
                  {exp.description.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

// src/components/Contact.tsx
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send the form data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    // Reset submission status after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Contact Me</h2>
        
        <div className="max-w-2xl mx-auto">
          {isSubmitted ? (
            <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6" role="alert">
              <p>Thank you for your message! I'll get back to you soon.</p>
            </div>
          ) : null}
          
          <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-8">
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                Name
              </label>
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                Email
              </label>
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="email"
                type="email"
                name=
                // src/components/Footer.tsx (continued)
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
              </svg>
            </a>
            <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
              </svg>
            </a>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <p>&copy; {new Date().getFullYear()} Your Name. All rights reserved.</p>
          <p className="text-sm mt-2">Built with React, TypeScript, and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

// src/App.css
/* 
This file can be used for any global styles that aren't handled by Tailwind CSS.
For a complete project, you would need to configure Tailwind CSS in your project.
*/

html {
  scroll-behavior: smooth;
}

/* Add padding to sections to account for fixed header */
section {
  padding-top: 4rem;
  margin-top: -4rem;
}

/* Required for vite.config.ts */
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});

// Required for tailwind.config.js
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

// Required for index.html
// index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Your Name | AI/ML Engineer & Full Stack Developer</title>
    <meta name="description" content="Portfolio of an AI/ML Engineer and Full Stack Developer showcasing projects and skills" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

// Required for main.tsx
// src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// Required for index.css
// src/index.css
@tailwind base;
@tailwind components;
@tailwind utilities;
