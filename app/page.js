"use client"
import React, { useState, useEffect } from "react"
import "./portfolio.css"
import { PersonalData } from "./info/info"

// Icons as simple SVG components
const MoonIcon = () => (
  <svg width='20' height='20' viewBox='0 0 24 24' fill='currentColor'>
    <path d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' />
  </svg>
)

const SunIcon = () => (
  <svg width='20' height='20' viewBox='0 0 24 24' fill='currentColor'>
    <path d='M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z' />
  </svg>
)

const DownloadIcon = () => (
  <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
    <path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3' />
  </svg>
)

const ExternalLinkIcon = () => (
  <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
    <path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3' />
  </svg>
)

const GithubIcon = () => (
  <svg width='24' height='24' viewBox='0 0 24 24' fill='currentColor'>
    <path d='M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' />
  </svg>
)

const LinkedinIcon = () => (
  <svg width='24' height='24' viewBox='0 0 24 24' fill='currentColor'>
    <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
  </svg>
)

const MailIcon = () => (
  <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
    <path d='M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' />
    <polyline points='22,6 12,13 2,6' />
  </svg>
)

const AwardIcon = () => (
  <svg width='40' height='40' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
    <circle cx='12' cy='8' r='7' />
    <polyline points='8.21 13.89 7 23 12 20 17 23 15.79 13.88' />
  </svg>
)

function Portfolio() {
  const [darkMode, setDarkMode] = useState(false)
  const [formData, setFormData] = useState({
    name: PersonalData.name,
    email: PersonalData.email,
    message: PersonalData.message,
  })

  // Skills data
  const skills = [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
    },
    {
      category: "Design",
      items: ["Figma", "Adobe XD", "Prototyping", "User Research", "Wireframing"],
    },
    {
      category: "Tools",
      items: ["Git", "VS Code", "Vercel", "npm/yarn", "Chrome DevTools"],
    },
  ]

  // Certifications data
  const certifications = [
    { name: "Advanced React Patterns", issuer: "Frontend Masters", year: "2024" },
    { name: "UX Design Professional", issuer: "Google", year: "2023" },
    { name: "TypeScript Deep Dive", issuer: "Udemy", year: "2023" },
  ]

  // Load theme preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark") {
      setDarkMode(true)
      document.body.classList.add("dark-mode")
    }
  }, [])

  // Toggle theme
  const toggleTheme = () => {
    setDarkMode(!darkMode)
    document.body.classList.toggle("dark-mode")
    localStorage.setItem("theme", !darkMode ? "dark" : "light")
  }

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields")
      return
    }

    console.log("Form submitted:", formData)
    alert("Thanks for reaching out! This is a demo form.")

    // Clear form
    setFormData({ name: "", email: "", message: "" })
  }

  // Handle resume download
  const handleDownloadResume = () => {
    alert("Resume download would trigger here. Connect this to your actual resume file.")
    // To actually download: window.location.href = '/resume.pdf';
  }

  return (
    <div className='portfolio'>
      {/* Navigation */}
      <nav className='nav'>
        <div className='nav-container'>
          <div className='logo'>{PersonalData.name}</div>
          <ul className='nav-links'>
            <li>
              <a href='#about'>About</a>
            </li>
            <li>
              <a href='#skills'>Skills</a>
            </li>
            <li>
              <a href='#projects'>Projects</a>
            </li>
            <li>
              <a href='#contact'>Contact</a>
            </li>
            <li>
              <button className='theme-toggle' onClick={toggleTheme} aria-label='Toggle theme'>
                {darkMode ? <SunIcon /> : <MoonIcon />}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className='hero'>
        <div className='container'>
          <div className='hero-content'>
            <div className='hero-text'>
              <h1>Frontend Engineer & UI/UX Designer</h1>
              <p>
                Crafting beautiful, intuitive digital experiences that users love. Specialized in
                React, Next.js, and modern frontend technologies.
              </p>
              <div className='hero-buttons'>
                <button className='btn btn-primary' onClick={handleDownloadResume}>
                  <DownloadIcon />
                  Download Resume
                </button>
                <a href='#contact' className='btn btn-secondary'>
                  Get in Touch
                </a>
              </div>
            </div>
            <div className='hero-image'></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id='about' className='section-alt'>
        <div className='container'>
          <h2>About Me</h2>
          <div className='about-grid'>
            <div className='about-text'>
              <p>
                I'm a passionate frontend engineer and UI/UX designer who believes that great design
                and clean code go hand in hand. With a keen eye for detail and a love for creating
                seamless user experiences, I bridge the gap between design and development.
              </p>
              <p>
                My approach combines modern frontend technologies with user-centered design
                principles to build products that are not only functional but delightful to use.
              </p>
            </div>
            <div className='about-cards'>
              <div className='about-card'>
                <h4>Frontend Development</h4>
                <p>
                  Building responsive, performant web applications with modern frameworks and best
                  practices.
                </p>
              </div>
              <div className='about-card'>
                <h4>UI/UX Design</h4>
                <p>
                  Designing intuitive interfaces through research, prototyping, and iterative user
                  testing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id='skills'>
        <div className='container'>
          <h2>Skills & Technologies</h2>
          <div className='skills-grid'>
            {skills.map((skillGroup, idx) => (
              <div key={idx} className='skill-card'>
                <h4>{skillGroup.category}</h4>
                <div className='skill-tags'>
                  {skillGroup.items.map((skill, i) => (
                    <span key={i} className='skill-tag'>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id='projects' className='section-alt'>
        <div className='container'>
          <h2>Projects</h2>
          <p className='projects-intro'>
            This section is currently being designed. Check back soon for project showcases!
          </p>
          <div className='projects-grid'>
            {[1, 2, 3].map((i) => (
              <div key={i} className='project-card'>
                <div className='project-image'></div>
                <h4>Project Title {i}</h4>
                <p>Project description will go here. Add your case studies and work samples.</p>
                <a href='#' className='project-link'>
                  View Project <ExternalLinkIcon />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section>
        <div className='container'>
          <h2>Certifications</h2>
          <div className='cert-grid'>
            {certifications.map((cert, idx) => (
              <div key={idx} className='cert-card'>
                <div className='cert-icon'>
                  <AwardIcon />
                </div>
                <h4>{cert.name}</h4>
                <p className='cert-issuer'>{cert.issuer}</p>
                <p className='cert-year'>{cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id='contact' className='section-alt'>
        <div className='container'>
          <h2 style={{ textAlign: "center" }}>Get In Touch</h2>
          <div className='contact-grid'>
            <div className='contact-info'>
              <h4>Let's Connect</h4>
              <p>
                I'm always interested in hearing about new projects and opportunities. Whether you
                have a question or just want to say hi, feel free to reach out!
              </p>
              <div className='social-links'>
                <a
                  href='https://github.com'
                  className='social-link'
                  aria-label='GitHub'
                  target='_blank'
                  rel='noopener noreferrer'>
                  <GithubIcon />
                </a>
                <a
                  href='https://linkedin.com'
                  className='social-link'
                  aria-label='LinkedIn'
                  target='_blank'
                  rel='noopener noreferrer'>
                  <LinkedinIcon />
                </a>
                <a href='mailto:your.email@example.com' className='social-link' aria-label='Email'>
                  <MailIcon />
                </a>
              </div>
            </div>
            <form className='contact-form' onSubmit={handleSubmit}>
              <div className='form-group'>
                <input
                  type='text'
                  name='name'
                  placeholder='Your Name'
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className='form-group'>
                <input
                  type='email'
                  name='email'
                  placeholder='Your Email'
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className='form-group'>
                <textarea
                  name='message'
                  placeholder='Your Message'
                  rows='5'
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <button type='submit' className='btn btn-primary' style={{ width: "100%" }}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className='container'>
          <p>© 2025 Your Name. Built with React and CSS.</p>
        </div>
      </footer>
    </div>
  )
}

export default Portfolio
