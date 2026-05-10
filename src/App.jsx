import React from 'react';
import { ArrowUpRight, Mail, Award, Star, ExternalLink } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import Dither from './Dither';

function App() {
  return (
    <>
      <header className="header">
        <div className="container">
          {/* Navbar */}
          <nav className="navbar">

            <ul className="nav-links">
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#works">Works</a></li>
              <li><a href="#achievements">Achievements</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
            <a href="/gowtham_resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Resume</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="about">
        <div className="dither-bg">
          <Dither
            waveColor={[0.3254901960784314, 0.3254901960784314, 0.3254901960784314]}
            disableAnimation={false}
            enableMouseInteraction={false}
            mouseRadius={1}
            colorNum={4}
            waveAmplitude={0.3}
            waveFrequency={0.1}
            waveSpeed={0.1}
          />
        </div>

        <div className="container hero-container">
          <div className="hero-content">
            <h1>K Gowtham<br />Vithal Sai</h1>
            <p>
              A results-driven Computer Science specialist with a focus on engineering
              intelligent systems. My approach combines technical precision with
              analytical problem-solving to deliver high-impact digital solutions. I bridge
              the gap between complex data structures and elegant user experiences.
            </p>
            <div className="social-links">
              <a href="https://github.com/Gowthamsai-k"><Github size={16} /> GITHUB</a>
              <a href="https://www.linkedin.com/in/gowtham-sai-k-54b8462a4/"><Linkedin size={16} /> LINKEDIN</a>
              <a href="mailto:gowthamsai0519@gmail.com"><Mail size={16} /> EMAIL</a>
            </div>
          </div>
          <div className="hero-image">
            <img src="/profile.png" alt="K Gowtham Vithal Sai" />
          </div>
        </div>
      </section>

      <div className="container">

        {/* Projects Section */}
        <section className="section" id="projects">
          <div className="section-header">
            <span className="section-subtitle">CURATED WORK</span>
            <h2 className="section-title">Major Projects</h2>
          </div>

          <div className="projects-grid">
            {/* Project 1 */}
            <div className="project-card">
              <img src="/aiva.png" alt="AIVA Project" className="project-img" />
              <div className="project-content">
                <span className="project-category">AI ASSISTANT</span>
                <h3 className="project-title font-heading text-accent">AIVA</h3>
                <p className="project-desc">Next-generation voice-integrated artificial intelligence for seamless task automation.</p>
                <a href="#" className="project-link text-accent">VIEW PROJECT <ArrowUpRight size={14} /></a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card">
              <img src="/edu.png" alt="Edu Event Link" className="project-img" />
              <div className="project-content">
                <span className="project-category">PLATFORM</span>
                <h3 className="project-title font-heading text-accent">Edu Event Link</h3>
                <p className="project-desc">A centralized ecosystem for academic networking and event synchronization.</p>
                <a href="#" className="project-link text-accent">VIEW PROJECT <ArrowUpRight size={14} /></a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-card">
              <img src="/risk.png" alt="AI Risk Prediction" className="project-img" />
              <div className="project-content">
                <span className="project-category">DATA SCIENCE</span>
                <h3 className="project-title font-heading text-accent">AI Risk Prediction</h3>
                <p className="project-desc">Machine learning models engineered to quantify and mitigate technical risks.</p>
                <a href="#" className="project-link text-accent">VIEW PROJECT <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </div>
        </section>

        {/* Accolades Section */}
        <section className="section" id="achievements">
          <div className="accolades-grid">
            <div className="accolades-header">
              <h2>Accolades &<br />Recognition</h2>
              <p>Validated expertise through global certifications and academic excellence</p>
              <a href="/gowtham_resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary">DOWNLOAD RESUME</a>
            </div>

            <div className="accolades-list">
              <div className="accolade-item">
                <div>
                  <span className="accolade-label">CERTIFICATION</span>
                  <div className="accolade-value">AWS Cloud Practitioner</div>
                </div>
                <Award className="accolade-icon" size={24} />
              </div>

              <div className="accolade-item">
                <div>
                  <span className="accolade-label">CERTIFICATION</span>
                  <div className="accolade-value">MongoDB Certified Associate</div>
                </div>
                <Award className="accolade-icon" size={24} />
              </div>

              <div className="accolade-item">
                <div>
                  <span className="accolade-label">ACADEMIC EXCELLENCE</span>
                  <div className="accolade-value">CGPA: 9.45 / 10.0</div>
                </div>
                <Star className="accolade-icon" size={24} />
              </div>
            </div>
          </div>
        </section>

        {/* Technical Experiments Section */}
        <section className="section" id="works">
          <div className="section-header">
            <h2 className="section-title text-accent">Technical Experiments</h2>
          </div>

          <div className="experiments-grid">
            <div className="experiment-card">
              <h4 className="experiment-title">Data Scraper CLI</h4>
              <p className="experiment-desc">Python-based tool for high-speed automated data extraction.</p>
            </div>

            <div className="experiment-card">
              <h4 className="experiment-title">Portfolio v1</h4>
              <p className="experiment-desc">A minimalist experimentation with grid layouts and CSS variables.</p>
            </div>

            <div className="experiment-card">
              <h4 className="experiment-title">API Middleware Stack</h4>
              <p className="experiment-desc">Security-first wrapper for microservice communication.</p>
            </div>

            <div className="experiment-card">
              <h4 className="experiment-title">Smart Image Filter</h4>
              <p className="experiment-desc">Lightweight image processing using pre-trained ML models.</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section" id="contact">
          <div className="contact-cta">
            <h2 className="font-heading text-accent">Let's build something significant.</h2>

            <div className="contact-details">
              <div>
                <span className="contact-item-label">ENQUIRIES</span>
                <div className="contact-item-value">gowthamsai0519@gmail.com</div>
              </div>
              <div>
                <span className="contact-item-label">PHONE</span>
                <div className="contact-item-value">+91 8074601169</div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">


          <div className="footer-links">
            <a href="https://www.linkedin.com/in/gowtham-sai-k-54b8462a4/">LinkedIn</a>
            <a href="https://github.com/Gowthamsai-k">Github</a>

          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
