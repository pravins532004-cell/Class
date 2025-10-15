import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>John Doe</h1>
        <p>Full Stack Developer</p>
        <p>Email: john@example.com | GitHub: @johndoe</p>
      </header>

      <section>
        <h2>About Me</h2>
        <p>
          I’m a passionate developer with 4+ years of experience in building responsive web applications using React, Node.js, and MongoDB.
        </p>
      </section>

      <section>
        <h2>Skills</h2>
        <ul>
          <li>React</li>
          <li>JavaScript (ES6+)</li>
          <li>Node.js</li>
          <li>Express</li>
          <li>MongoDB</li>
          <li>HTML/CSS</li>
        </ul>
      </section>

      <section>
        <h2>Experience</h2>
        <div>
          <h3>Frontend Developer — TechCorp</h3>
          <p>Jan 2022 - Present</p>
          <ul>
            <li>Built and maintained React applications.</li>
            <li>Collaborated with designers and backend engineers.</li>
          </ul>
        </div>
      </section>

      <section>
        <h2>Projects</h2>
        <div>
          <h3>Portfolio Website</h3>
          <p>A personal portfolio built with React and hosted on GitHub Pages.</p>
          <a href="https://github.com/johndoe/portfolio" target="_blank" rel="noreferrer">View Code</a>
        </div>
      </section>

      <section>
        <h2>Education</h2>
        <p>B.Sc. in Computer Science – XYZ University (2017 - 2021)</p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>Email: john@example.com</p>
        <p>LinkedIn: <a href="https://linkedin.com/in/johndoe" target="_blank" rel="noreferrer">linkedin.com/in/johndoe</a></p>
        <p>GitHub: <a href="https://github.com/johndoe" target="_blank" rel="noreferrer">github.com/johndoe</a></p>
      </section>
    </div>
  );
}

export default App;

