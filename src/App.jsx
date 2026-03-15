import Lenis from '@studio-freight/lenis'
import "./App.css"
import { useEffect, useState, useRef } from "react"

function App() {

  const [ascii, setAscii] = useState("")
  const [showProjects, setShowProjects] = useState(false)
  const [showSkills, setShowSkills] = useState(false)

  const projectsRef = useRef(null)
  const skillsRef = useRef(null)

  useEffect(() => {

  const observer = new IntersectionObserver(
    ([entry]) => {

      if (entry.isIntersecting) {
        setShowProjects(true);

        // STOP observing after first animation
        observer.unobserve(entry.target);
      }

    },
    { threshold: 0.3 }
  );

  if (projectsRef.current) {
    observer.observe(projectsRef.current);
  }

  return () => observer.disconnect();

}, []);

useEffect(() => {

  const observer = new IntersectionObserver(
    ([entry]) => {

      if (entry.isIntersecting) {
        setShowSkills(true)

        observer.unobserve(entry.target)
      }

    },
    { threshold: 0.3 }
  )

  if (skillsRef.current) {
    observer.observe(skillsRef.current)
  }

  return () => observer.disconnect()

}, [])

  useEffect(() => {

    const chars = "01<>/{}[]#@$%^&*"

    const generate = () => {
      let rows = 33
      let cols = 90
      let output = ""

      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          output += chars[Math.floor(Math.random() * chars.length)]
        }
        output += "\n"
      }

      setAscii(output)
    }

    const interval = setInterval(generate, 600)
    return () => clearInterval(interval)

  }, [])
  
  const scrollToProjects = (e) => {
  e.preventDefault();

  const section = document.getElementById("projects");

  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
};

  return (
    <>

      {/* NAVBAR */}
      <nav className="navbar">
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#projects" onClick={scrollToProjects}>Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#work">Work</a></li>
        </ul>
      </nav>

      

      {/* HERO */}
      <section id="home" className="hero">

        <div className="hero-text">
          <p>Hey, I'm</p>
          <h1>Chetan</h1>
          <h2>Automation Engineer</h2>

          <p>
            I work in Industrial Automation using TIA Portal and PLC programming.
            I also design HMI and SCADA systems.
          </p>
        </div>

        <div className="ascii">
          <pre>{ascii}</pre>
        </div>

      </section>

      {/* PROJECTS */}

      <section
        id="projects"
        ref={projectsRef}
        className={`projects-section ${showProjects ? "show" : ""}`}
      >
        

        <h2 className="projects-title">Features Projects</h2>
        <p className="projects-intro">A showcase of my expertise in Industrial Automation, PLC programming, and full-stack Web Development.
           Each project reflects a commitment to efficiency and modern technical standards.</p>
        <div className="project-grid">

          <div className="project-card">
            <h3>WinCC Unified Modernization & Custom Web Controls</h3>
            <p className="project-desc">
              I developed a modern SCADA solution using WinCC Unified RT to replace traditional,
               static HMI screens. By integrating Custom Web Controls (CWC), I moved beyond standard
                library limits to create high-quality, responsive dashboards. This project focused on 
                making complex industrial data easy to read for operators through clean UI design and real-time reporting tools.
            </p>
          </div>

          <div className="project-card">
            <h3>Industrial Process Automation with TIA Portal</h3>
            <p className="project-desc">
              In this project, I handled the full automation logic using Siemens TIA Portal.
               I programmed the PLC to manage machine sequences, ensuring high reliability and safety. The system was designed to be modular,
               making it easy to maintain and expand. I also worked on the hardware configuration to ensure seamless communication between the PLC and the factory floor
            </p>
          </div>

          <div className="project-card">
            <h3>Smart Reporting & CWC Dashboard</h3>
            <p className="project-desc">
              I created a specialized reporting tool embedded directly into the SCADA environment. Using Custom Web Controls (CWC), I built interactive charts and data tables
               that allow managers to track production trends in real-time. This eliminated the need for manual paperwork and provided a single "source of truth" for the entire facility.
            </p>
          </div>

        </div>

        <div className="projects-footer">
          <h2 className="our-projects-title">Our Projects</h2>
        </div>

      </section>


      <section
  id="skills"
  ref={skillsRef}
  className={`skills-section ${showSkills ? "show" : ""}`}
>

  <h2 className="skills-title">Skills</h2>

  <p className="skills-intro">
    A combination of industrial automation expertise and modern web development skills
    used to build reliable, scalable, and efficient solutions.
  </p>

  <div className="skills-grid">

    <div className="skill-card">
      <h3>Industrial Automation</h3>
      <ul>
        <li>Siemens TIA Portal</li>
        <li>PLC Programming</li>
        <li>WinCC Unified</li>
        <li>SCADA Systems</li>
      </ul>
    </div>

    <div className="skill-card">
      <h3>Programming</h3>
      <ul>
        <li>Python</li>
        <li>JavaScript</li>
      </ul>
    </div>

    <div className="skill-card">
      <h3>Web Development</h3>
      <ul>
        <li>React.js</li>
        <li>HTML / CSS</li>
        <li>Responsive UI</li>
      </ul>
    </div>

    <div className="skill-card">
      <h3>Database</h3>
      <ul>
        <li>MS SQL Server</li>
      </ul>
    </div>

  </div>

</section>

    </>
  )
}

export default App