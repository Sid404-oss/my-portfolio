import { useEffect } from "react";
import "./App.css";

const skills = [
  { name: "Python", type: "Language", icon: "Py" },
  { name: "JavaScript", type: "Language", icon: "JS" },
  { name: "React.js", type: "Frontend", icon: "⚛" },
  { name: "Next.js", type: "Frontend", icon: "N" },
  { name: "HTML & CSS", type: "Frontend", icon: "5" },
  { name: "Node.js", type: "Backend", icon: "⬡" },
  { name: "MongoDB", type: "Database", icon: "M" },
  { name: "SQL", type: "Database", icon: "▤" },
  { name: "Git & GitHub", type: "Tools", icon: "⌘" },
  { name: "Data Structures", type: "Core CS", icon: "◇" },
  { name: "DBMS", type: "Core CS", icon: "▦" },
  { name: "Computer Networks", type: "Core CS", icon: "◎" },
];

const projects = [
  {
    number: "01",
    name: "AI PDF Chatbot",
    category: "AI / RETRIEVAL AUGMENTED GENERATION",
    description:
      "An AI-powered application for asking questions about uploaded PDF documents, with answers grounded in retrieved document content.",
    status: "In progress",
    tags: ["Python", "Streamlit", "FAISS", "Gemini API"],
  },
  {
    number: "02",
    name: "JobFinder",
    category: "WEB DEVELOPMENT",
    description:
      "A job discovery platform concept focused on helping users explore opportunities through a straightforward interface.",
    status: "In progress",
    tags: ["React", "JavaScript", "Web"],
  },
  {
    number: "03",
    name: "Face Attendance System",
    category: "COMPUTER VISION",
    description:
      "A Python application using face recognition to identify registered users and support attendance management.",
    status: "Completed",
    tags: ["Python", "OpenCV", "Computer Vision"],
    link: "https://github.com/Sid404-oss/Face-Attendance-System",
  },
  {
    number: "04",
    name: "To-Do List",
    category: "DESKTOP APPLICATION",
    description:
      "A lightweight desktop task manager built with Python and Tkinter for organizing everyday tasks.",
    status: "Completed",
    tags: ["Python", "Tkinter", "GUI"],
    link: "https://github.com/Sid404-oss/to-do-list-python",
  },
];

function App() {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio">
      <div className="background-glow glow-purple" />
      <div className="background-glow glow-blue" />
      <div className="background-grid" />

      <header className="navbar">
        <a className="logo" href="#home" aria-label="Sidharth home">sid<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="mailto:sidharthmanoj101@gmail.com">Let's talk <span>↗</span></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-content">
            <div className="availability"><span className="status-dot" /> Open to internship opportunities</div>
            <p className="eyebrow">HELLO, I'M <span className="name-white">SIDHARTH MANOJ</span></p>
            <h1>Turning ideas<br />into <span className="gradient-text">digital</span><br />experiences<span className="period">.</span></h1>
            <p className="hero-description">
              I'm a Computer Science undergraduate interested in software
              engineering, full-stack development and AI. I enjoy learning by
              building practical projects and solving problems with code.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
              <a className="button button-secondary" href="mailto:sidharthmanoj101@gmail.com">Get in touch</a>
              <a href="/resume.pdf" className="button button-glass" download>
                Download Resume ↓
              </a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/Sid404-oss" target="_blank" rel="noreferrer">GitHub ↗</a>
              <span />
              <a href="mailto:sidharthmanoj101@gmail.com">Email ↗</a>
            </div>
          </div>

          <div className="hero-art" aria-label="Decorative code editor illustration">
            <div className="art-orbit orbit-a" />
            <div className="art-orbit orbit-b" />
            <div className="code-window">
              <div className="window-bar">
                <div className="window-dots"><i /><i /><i /></div>
                <span>developer.js</span>
                <span className="window-mark">•••</span>
              </div>
              <div className="code-content">
                <p className="code-comment">// A little about me</p>
                <p><span className="code-purple">const</span> developer = {"{"}</p>
                <p className="indent"><span className="code-blue">name</span>: <span className="code-green">"Sidharth Manoj"</span>,</p>
                <p className="indent"><span className="code-blue">degree</span>: <span className="code-green">"B.Tech CSE"</span>,</p>
                <p className="indent"><span className="code-blue">interests</span>: [</p>
                <p className="indent2"><span className="code-green">"Software"</span>,</p>
                <p className="indent2"><span className="code-green">"Web development"</span>,</p>
                <p className="indent2"><span className="code-green">"AI"</span></p>
                <p className="indent">],</p>
                <p className="indent"><span className="code-blue">status</span>: <span className="code-green">"Always learning"</span></p>
                <p>{"};"}</p>
                <div className="code-cursor" />
              </div>
              <div className="window-footer"><span><i /> Available for opportunities</span><span>KERALA, INDIA</span></div>
            </div>
            <div className="art-tag tag-one">{"<"} curious mind / {">"}</div>
            <div className="art-tag tag-two"><span>✳</span> Building & learning</div>
            <div className="art-spark spark-one">✦</div>
            <div className="art-spark spark-two">✧</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="section section-wrap" id="about">
          <div className="section-heading reveal">
            <p className="eyebrow">01 / ABOUT ME</p>
            <h2>Curious by nature.<br /><span className="gradient-text">Developer by choice.</span></h2>
          </div>
          <div className="about-grid">
            <article className="about-copy panel reveal">
              <p className="panel-kicker">A LITTLE INTRODUCTION</p>
              <p>
                I'm a third-year B.Tech Computer Science student at Government
                College of Engineering. I'm interested in creating useful
                software and exploring how technology can solve everyday
                problems.
              </p>
              <p>
                I'm currently strengthening my programming foundations while
                learning modern web technologies and building projects that
                help me grow as a developer.
              </p>
            </article>
            <div className="facts-column">
              <article className="fact-card panel reveal">
                <span className="fact-label">EDUCATION</span>
                <h3>B.Tech · Computer Science</h3>
                <p>Government College of Engineering</p>
                <span className="fact-highlight">Expected graduation · 2028</span>
              </article>
              <article className="fact-card panel reveal">
                <span className="fact-label">CURRENT CGPA</span>
                <div className="cgpa">7.85<span> / 10</span></div>
                <p>Academic progress</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-wrap" id="skills">
          <div className="section-heading reveal">
            <p className="eyebrow">02 / MY TOOLKIT</p>
            <h2>Tools I use to <span className="gradient-text">create.</span></h2>
            <p className="section-subtitle">Technologies and computer science fundamentals I'm learning and practising.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="skill-card panel reveal" key={skill.name} style={{ "--delay": `${index * 35}ms` }}>
                <span className="skill-icon">{skill.icon}</span>
                <span className="skill-info"><strong>{skill.name}</strong><small>{skill.type}</small></span>
                <span className="skill-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-wrap" id="projects">
          <div className="section-heading reveal">
            <p className="eyebrow">03 / SELECTED WORK</p>
            <h2>Learning by <span className="gradient-text">building.</span></h2>
            <p className="section-subtitle">A few projects I've worked on, including experiments currently in progress.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card panel reveal" key={project.number}>
                <div className="project-top"><span className="project-number">PROJECT / {project.number}</span><span className={`project-status ${project.status === "Completed" ? "is-complete" : ""}`}>{project.status}</span></div>
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="project-bottom">
                  {project.link ? <a href={project.link} target="_blank" rel="noreferrer">View source code <span>↗</span></a> : <span className="in-development">Currently in development</span>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-wrap contact-section" id="contact">
          <div className="contact-panel panel reveal">
            <p className="eyebrow">04 / GET IN TOUCH</p>
            <h2>Let's build something<br /><span className="gradient-text">meaningful.</span></h2>
            <p>I'm looking for opportunities to learn, collaborate and contribute to real-world software projects.</p>
            <a className="button button-primary" href="mailto:sidharthmanoj101@gmail.com">Send me an email <span>↗</span></a>
            <div className="contact-links">
              <a href="mailto:sidharthmanoj101@gmail.com">Email ↗</a>
              <a href="https://github.com/Sid404-oss" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="logo" href="#home">sid<span>.</span></a>
        <p>Designed & built by Sidharth Manoj · © 2026</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
