import React from "react";

function About() {
  return (
    <div className="about">
      <h2>About Me</h2>
      <img 
        src="/profile.jpg" 
        alt="Your Name" 
        className="about-img" 
      />
      <p>Hello! My name is Your Name. I am a web development student learning React and building modern web applications.</p>
      <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
        View My Resume (PDF)
      </a>
    </div>
  );
}

export default About;
