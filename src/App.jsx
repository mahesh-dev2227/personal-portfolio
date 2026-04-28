import { useState } from 'react'
import './App.css'
import grwebet from './App'; 

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div class="cursor-glow" id="cursorGlow"></div>
 
<nav>
  <div class="nav-logo">MK.V</div>
  <ul class="nav-links">
    <li><a href="#about">About</a></li>
    <li><a href="#skills">Skills</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#education">Education</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>
 
<section id="hero">
  <div class="hero-grid-bg"></div>
  <div class="hero-content">
    <div class="hero-tag">Available for opportunities</div>
    <h1 class="hero-name">
      Mahesh<br/>
      <span class="line2">Kumar V.</span>
    </h1>
    <p class="hero-desc">
      Full Stack Developer crafting scalable web applications with Java, Spring Boot, and ReactJS. Turning ideas into elegant, working software.
    </p>
    <div class="hero-actions">
      <a href="#projects" class="btn-primary">View Projects</a>
      <a href="#contact" class="btn-ghost">Get in Touch</a>
    </div>
  </div>
  <div class="hero-stats">
    <div class="stat-item">
      <div class="stat-num">2+</div>
      <div class="stat-label">Projects</div>
    </div>
    <div class="stat-item">
      <div class="stat-num">3+</div>
      <div class="stat-label">Certifications</div>
    </div>
    <div class="stat-item">
      <div class="stat-num">6+</div>
      <div class="stat-label">Technologies</div>
    </div>
  </div>
</section>
 
<section id="about">
  <div class="about-text">
    <div class="section-label">// About Me</div>
    <h2 class="section-title">Building the <span>web</span> one stack at a time</h2>
    <p>Passionate and detail-oriented Full Stack Developer with a strong foundation in Java, Spring Boot, ReactJS, and modern web technologies.</p>
    <p>Seeking an entry-level opportunity to apply my programming knowledge, contribute to team projects, and build scalable applications in a dynamic IT environment.</p>
    <div class="lang-badges">
      <span class="lang-badge">Tamil</span>
      <span class="lang-badge">English</span>
      <span class="lang-badge">Malayalam</span>
    </div>
  </div>
  <div>
    <ul class="contact-list">
      <li><span>📞</span> 8838615366</li>
      <li><span>✉️</span> vmakesh66@gmail.com</li>
      <li><span>📍</span> Coimbatore - 641101</li>
    </ul>
  </div>
</section>
 
<section id="skills">
  <div class="section-label">// Technical Skills</div>
  <h2 class="section-title">What I <span>work with</span></h2>
  <div class="skills-grid">
    <div class="skill-card">
      <div class="skill-icon">🎨</div>
      <div class="skill-cat">Frontend</div>
      <div class="skill-tags">
        <span class="skill-tag">HTML</span>
        <span class="skill-tag">CSS</span>
        <span class="skill-tag">JavaScript</span>
        <span class="skill-tag">ReactJS</span>
        <span class="skill-tag">Bootstrap</span>
      </div>
    </div>
    <div class="skill-card">
      <div class="skill-icon">⚙️</div>
      <div class="skill-cat">Backend</div>
      <div class="skill-tags">
        <span class="skill-tag">Java</span>
        <span class="skill-tag">Spring Boot</span>
        <span class="skill-tag">Hibernate</span>
        <span class="skill-tag">JDBC</span>
      </div>
    </div>
    <div class="skill-card">
      <div class="skill-icon">🗄️</div>
      <div class="skill-cat">Database</div>
      <div class="skill-tags">
        <span class="skill-tag">SQL</span>
        <span class="skill-tag">MySQL</span>
      </div>
    </div>
    <div class="skill-card">
      <div class="skill-icon">🛠️</div>
      <div class="skill-cat">Dev Tools</div>
      <div class="skill-tags">
        <span class="skill-tag">Git</span>
        <span class="skill-tag">GitHub</span>
      </div>
    </div>
  </div>
</section>
 
<section id="projects">
  <div class="section-label">// Projects</div>
  <h2 class="section-title">Things I've <span>built</span></h2>
  <div class="projects-grid">
    <div class="project-card">
      <div class="project-num">01</div>
      <h3 class="project-title">E-Commerce Platform</h3>
      <p class="project-desc">A fully responsive shopping website featuring product search, cart management, and seamless checkout functionality. Focused on performance optimization and exceptional user experience.</p>
      <div class="project-tech">
        <span class="tech-pill">ReactJS</span>
        <span class="tech-pill">CSS</span>
        <span class="tech-pill">JavaScript</span>
        <span class="tech-pill">SQL</span>
      </div>
    </div>
    <div class="project-card">
      <div class="project-num">02</div>
      <h3 class="project-title">Tourist Management System</h3>
      <p class="project-desc">A comprehensive web application for tourist bookings with efficient booking operations, user data management, and a scalable backend architecture.</p>
      <div class="project-tech">
        <span class="tech-pill">Java</span>
        <span class="tech-pill">Spring Boot</span>
        <span class="tech-pill">Hibernate</span>
        <span class="tech-pill">SQL</span>
      </div>
    </div>
  </div>
</section>
 
<section id="education">
  <div class="section-label">// Education</div>
  <h2 class="section-title">Academic <span>background</span></h2>
  <div class="edu-timeline">
    <div class="edu-item">
      <div class="edu-year">2021 – 2024</div>
      <div class="edu-degree">Bachelor of Commerce (Computer Applications)</div>
      <div class="edu-school">Kovai Kalaimagal College of Arts and Science, Coimbatore</div>
      <span class="edu-score">65%</span>
    </div>
    <div class="edu-item">
      <div class="edu-year">2021</div>
      <div class="edu-degree">Higher Secondary School (12th)</div>
      <div class="edu-school">Government Higher Secondary School, Alandurai</div>
      <span class="edu-score">84%</span>
    </div>
    <div class="edu-item">
      <div class="edu-year">2019</div>
      <div class="edu-degree">SSLC (10th Standard)</div>
      <div class="edu-school">Government Higher Secondary School, Alandurai</div>
      <span class="edu-score">72%</span>
    </div>
  </div>
</section>
 
<section id="certifications">
  <div class="section-label">// Certifications</div>
  <h2 class="section-title">Credentials & <span>learning</span></h2>
  <div class="cert-grid">
    <div class="cert-card">
      <div class="cert-icon">☕</div>
      <div>
        <div class="cert-name">Java Full Stack Development</div>
        <div class="cert-issuer">IDM Tech Park · Jun 2025 – Dec 2025</div>
      </div>
    </div>
    <div class="cert-card">
      <div class="cert-icon">⚡</div>
      <div>
        <div class="cert-name">JavaScript Essentials</div>
        <div class="cert-issuer">Udemy</div>
      </div>
    </div>
    <div class="cert-card">
      <div class="cert-icon">📊</div>
      <div>
        <div class="cert-name">Tally & GST Basics</div>
        <div class="cert-issuer">Aakam Instruction</div>
      </div>
    </div>
  </div>
</section>
 
<section id="activities">
  <div class="section-label">// Co-Curricular</div>
  <h2 class="section-title">Beyond <span>code</span></h2>
  <ul class="activities-list">
    <li class="activity-item">Workshop on Java Programming — Kovai Kalaimagal College of Arts and Science</li>
    <li class="activity-item">Genesis Intercollege Competition — Dr. NGP Arts and Science College</li>
    <li class="activity-item">Diploma in Yoga for Youth Empowerment — Vethathiri Maharishi Institute</li>
  </ul>
</section>
 
<section id="contact">
  <div class="section-label">// Contact</div>
  <h2 class="contact-cta">Let's <span class="highlight">work</span><br/>together</h2>
  <p class="contact-sub">Open to internships, entry-level roles, and freelance projects.</p>
  <a href="mailto:vmakesh66@gmail.com" class="btn-primary">Send Me an Email →</a>
  <div class="contact-links">
    <a class="contact-chip" href="tel:8838615366">📞 8838615366</a>
    <a class="contact-chip" href="mailto:vmakesh66@gmail.com">✉️ vmakesh66@gmail.com</a>
    <a class="contact-chip" href="#">📍 Coimbatore, Tamil Nadu</a>
  </div>
</section>
 
<footer>
  <span>© 2026 Mahesh Kumar V.</span>
  <span>FULL STACK DEVELOPER</span>
</footer>
    </>
  )
}

export default App
