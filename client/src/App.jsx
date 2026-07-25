import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/projects')
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error('Error fetching projects:', err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Thanks for reaching out! (Form saving comes next)');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div>
      <nav className="navbar">
        <h2>Yaashidha</h2>
        <div>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <div className="hero">
        <h1>Hi, I'm Yaashidha 👋</h1>
        <p>Full Stack Developer | Building things with React, Node & PostgreSQL</p>
      </div>

      <div id="about" className="section">
        <h2>About Me</h2>
        <p>
          I'm a Full Stack Development intern passionate about building web applications
          from front to back. This portfolio itself is one of my projects — built with
          React, Express, and PostgreSQL.
        </p>
      </div>

      <div id="projects" className="section">
        <h2>Projects</h2>
        {projects.length === 0 ? (
          <p>Loading projects...</p>
        ) : (
          projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p><strong>Tech:</strong> {project.tech_stack}</p>
              <a href={project.github_link} target="_blank" rel="noreferrer">GitHub</a>
              <a href={project.live_link} target="_blank" rel="noreferrer">Live Demo</a>
            </div>
          ))
        )}
      </div>

      <div id="skills" className="section">
        <h2>Skills</h2>
        <div className="skills-list">
          {['React', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'Git', 'HTML/CSS'].map((skill) => (
            <span key={skill} className="skill-badge">{skill}</span>
          ))}
        </div>
      </div>

      <div id="contact" className="section">
        <h2>Contact Me</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send Message</button>
        </form>
        {status && <p>{status}</p>}
      </div>

      <footer>© 2026 Yaashidha. Built with React, Node & PostgreSQL.</footer>
    </div>
  );
}

export default App;