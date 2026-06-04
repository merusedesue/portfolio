import { motion } from "framer-motion";
import {
  FaCamera,
  FaCode,
  FaVideo,
  FaUserTie,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function App() {
  const skills = [
    "Photography",
    "Tailoring",
    "Computer Literate",
    "Other Languages",
    "Active Listener",
    "Results-Oriented",
  ];

  const projects = [
    {
      title: "Weather App",
      description: "Real-time weather application using API integration.",
    },
    {
      title: "Quiz App",
      description: "Interactive quiz application with score tracking.",
    },
    {
      title: "Cloud Note App",
      description: "Cloud-based note taking application.",
    },
  ];

  return (
    <div className="app">
      {/* HEADER */}
      <header>
        <h1>Ana.dev</h1>
      </header>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h2>Hi, I'm</h2>
            <h1>Ana Mercedes U. Ebo</h1>
            <p className="role">Front-End Developer • IT Student</p>

            <p>
              Motivated and detail-oriented individual with a passion
              for technology, creativity, and professional growth. I create
              beautiful web experiences and explore creative solutions through code.
            </p>

            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                View Projects
              </a>
              <div className="social-links">
                <a
                  href="https://github.com/merusedesue"
                  target="_blank"
                  rel="noreferrer"
                  title="GitHub"
                >
                  <FaGithub size={24} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  title="LinkedIn"
                >
                  <FaLinkedin size={24} />
                </a>
              </div>
            </div>
          </div>

          <motion.div
            className="profile-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={import.meta.env.BASE_URL + encodeURI('profile.jpg')}
              alt="Ana Mercedes U. Ebo"
              className="profile-pic"
            />
            <h3>Ana Mercedes</h3>
            <p className="subtitle">IT Student • Developer</p>
            <div className="status-badge">✓ Available for work</div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <h2>About Me</h2>
        <div className="card">
          <p>
            Hi! I'm Ana, a motivated and detail-oriented individual with a passion
            for learning, technology, and professional growth. I recently
            completed my On-the-Job Training where I gained experience in data
            management, documentation, and administrative support. I'm passionate about
            front-end development and creating beautiful, functional user interfaces.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section">
        <h2>Skills</h2>

        <div className="skills">
          {skills.map((skill, index) => (
            <motion.div
              className="card"
              key={index}
              whileHover={{ scale: 1.05 }}
            >
              <h3>{skill}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <h2>What I Do</h2>

        <div className="services">
          <motion.div
            className="card"
            whileHover={{ scale: 1.05 }}
          >
            <FaCode size={40} />
            <h3>Front-End Development</h3>
            <p>Creating beautiful and responsive web applications using React and modern technologies.</p>
          </motion.div>

          <motion.div
            className="card"
            whileHover={{ scale: 1.05 }}
          >
            <FaCamera size={40} />
            <h3>Photography</h3>
            <p>Professional photography with an eye for detail and artistic composition.</p>
          </motion.div>

          <motion.div
            className="card"
            whileHover={{ scale: 1.05 }}
          >
            <FaVideo size={40} />
            <h3>Video Editing</h3>
            <p>Creative video editing and post-production with professional quality.</p>
          </motion.div>

          <motion.div
            className="card"
            whileHover={{ scale: 1.05 }}
          >
            <FaUserTie size={40} />
            <h3>Customer Service</h3>
            <p>Professional communication and support with a focus on customer satisfaction.</p>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <h2>Projects</h2>

        <div className="projects">
          {projects.map((project, index) => (
            <motion.div
              className="card"
              key={index}
              whileHover={{
                scale: 1.05,
              }}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CERTIFICATES */}
      <section className="section">
        <h2>Certificates</h2>

        <div className="certificates">
          <motion.div
            className="certificate-card"
            whileHover={{ scale: 1.05 }}
          >
            <img src={import.meta.env.BASE_URL + encodeURI('certificate 1.jpg')} alt="Certificate 1" />
          </motion.div>

          <motion.div
            className="certificate-card"
            whileHover={{ scale: 1.05 }}
          >
            <img src={import.meta.env.BASE_URL + encodeURI('certificate 2.jpg')} alt="Certificate 2" />
          </motion.div>

          <motion.div
            className="certificate-card"
            whileHover={{ scale: 1.05 }}
          >
            <img src={import.meta.env.BASE_URL + encodeURI('certificate 3.png')} alt="Certificate 3" />
          </motion.div>

          <motion.div
            className="certificate-card"
            whileHover={{ scale: 1.05 }}
          >
            <img src={import.meta.env.BASE_URL + encodeURI('ojt certificate.png')} alt="OJT Certificate" />
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section">
        <h2>OJT Experience</h2>

        <div className="card">
          <h3>HEADQUARTERS East Mindanao Command Armed Forces of the Philippines (EMC, AFP)</h3>

          <p>
            Completed 486 hours of OJT involving data encoding, document
            preparation, administrative support, office coordination, and record
            management. Gained practical experience in professional environments
            and administrative operations.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section">
        <h2>Contact & Connect</h2>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a
            href="https://github.com/merusedesue"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            → GitHub
          </a>
          <a
            href="mailto:your-email@example.com"
            className="btn btn-secondary"
          >
            → Email Me
          </a>
        </div>
      </section>
    </div>
  );
}

export default App;