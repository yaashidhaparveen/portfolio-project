import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/projects')
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error('Error fetching projects:', err));
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>My Portfolio</h1>
      <h2>Projects</h2>
      {projects.length === 0 ? (
        <p>Loading projects...</p>
      ) : (
        projects.map((project) => (
          <div
            key={project.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: '8px',
              padding: '1rem',
              marginBottom: '1rem',
            }}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p><strong>Tech:</strong> {project.tech_stack}</p>
            <a href={project.github_link} target="_blank" rel="noreferrer">GitHub</a>{' | '}
            <a href={project.live_link} target="_blank" rel="noreferrer">Live Demo</a>
          </div>
        ))
      )}
    </div>
  );
}

export default App;