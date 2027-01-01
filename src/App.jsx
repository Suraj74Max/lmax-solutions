import { motion } from "framer-motion";
import ServiceDetails from "./pages/ServiceDetails";
import ProjectDetails from "./pages/ProjectDetails";
import {
  Camera,
  Code2,
  Smartphone,
  Globe,
  Palette,
  ArrowRight,
  Menu,
  Users,
  X,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  Monitor,
} from "lucide-react";
import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [selectedService, setSelectedService] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const services = [
    {
      icon: <Smartphone />,
      title: "Mobile App Development",
      description:
        "Modern and powerful Android and iOS applications designed to deliver excellent user experiences.",
    },
    {
      icon: <Code2 />,
      title: "Software Development",
      description:
        "Custom software solutions developed to simplify operations and improve business productivity.",
    },
    {
      icon: <Monitor />,
      title: "Custom Business Management Systems",
      description:
        "Complete business management solutions to manage orders, customers, employees, payments and daily operations.",
    },
    {
      icon: <Globe />,
      title: "POS & Inventory Systems",
      description:
        "Smart point-of-sale and inventory management solutions to manage sales, stock, purchases and business transactions.",
    },
  ];

  // const projects = [
  //   {
  //     name: "Business Management System",
  //     type: "Custom Software",
  //     icon: <Monitor />,
  //   },
  //   {
  //     name: "Modern E-Commerce Website",
  //     type: "Web Development",
  //     icon: <Globe />,
  //   },
  //   {
  //     name: "Mobile Application",
  //     type: "App Development",
  //     icon: <Smartphone />,
  //   },
  // ];

  const projects = [
    {
      name: "Business Management System",
      type: "Custom Software",
      icon: <Monitor />,
      description:
        "Complete business management solution for handling daily business operations.",
    },
    {
      name: "Modern E-Commerce Website",
      type: "E-Commerce",
      icon: <Globe />,
      description:
        "Modern online shopping experience with a clean and responsive design.",
    },
    {
      name: "Mobile Application",
      type: "Mobile App",
      icon: <Smartphone />,
      description:
        "Powerful mobile application designed for modern business needs.",
    },
  ];

  const closeMenu = () => setMenuOpen(false);

  if (selectedService) {
    return (
      <ServiceDetails
        serviceName={selectedService}
        onBack={() => setSelectedService(null)}
      />
    );
  }

  if (selectedProject) {
    return (
      <ProjectDetails
        projectName={selectedProject}
        onBack={() => setSelectedProject(null)}
      />
    );
  }

  return (
    <div className="website">
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-icon">
            <Code2 size={25} />
          </span>
          <span>
            LMAX<span className="purple-text">.</span>
            <small>SOLUTIONS</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {["Home", "About", "Services", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a href="#contact" className="nav-button" onClick={closeMenu}>
            Let's Talk <ArrowRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Sparkles size={15} />
              INNOVATION MEETS TECHNOLOGY
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              We Build Digital
              <span className="gradient-text"> Experiences</span>
              That Matter.
            </motion.h1>

            <p className="hero-description">
              Transform your ideas into powerful digital solutions. We create
              innovative websites, mobile applications and software that move
              your business forward.
            </p>

            <div className="hero-buttons">
              <a href="#services" className="primary-button">
                Explore Services <ArrowRight size={18} />
              </a>
              <a href="#projects" className="secondary-button">
                View Our Work
              </a>
            </div>

            <div className="hero-trust">
              <CheckCircle2 size={17} />
              <span>Creative Solutions. Powerful Technology.</span>
            </div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="hero-glow"></div>
            <div className="hero-icon">
              <Code2 size={95} strokeWidth={1.2} />
            </div>
            <div className="floating-card card-one">
              <Globe size={20} /> Web Solutions
            </div>
            <div className="floating-card card-two">
              <Smartphone size={20} /> Mobile Apps
            </div>
            <div className="floating-card card-three">
              <Sparkles size={20} /> Innovation
            </div>
          </motion.div>
        </section>

        {/* ABOUT */}
        <section className="about section-container" id="about">
          <div className="section-label">ABOUT LMAX</div>
          <h2>
            Technology That{" "}
            <span className="gradient-text">Moves You Forward.</span>
          </h2>
          <p className="section-description">
            At LMAX Solutions, we believe technology should make life easier and
            businesses stronger. We focus on creating reliable, modern and
            innovative digital solutions for real-world challenges.
          </p>
          <div className="about-highlight">
            <Sparkles size={25} />
            <div>
              <h3>Ideas Into Reality</h3>
              <p>
                From concept to launch, we help bring your digital vision to
                life.
              </p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services section-container" id="services">
          <div className="section-label">WHAT WE DO</div>
          <h2>
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="section-description">
            Everything you need to build your digital future.
          </p>

          <div className="service-grid">
            {services.map((service, index) => (
              <motion.div
                className="service-card"
                key={service.title}
                onClick={() => setSelectedService(service.title)}
                style={{ cursor: "pointer" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact">
                  Learn More <ArrowRight size={16} />
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects section-container" id="projects">
          <div className="section-label">OUR WORK</div>
          <h2>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-description">
            Digital experiences built with creativity and technology.
          </p>

          <div className="project-grid">
            {projects.map((project, index) => (
              // <motion.div
              //   className="project-card"
              //   key={project.name}
              //   whileHover={{ y: -8 }}
              // >
              <motion.div
                className="project-card"
                key={project.name}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedProject(project.name)}
                style={{ cursor: "pointer" }}
              >
                <div className="project-preview">
                  {project.icon}
                  <span>PROJECT 0{index + 1}</span>
                </div>
                {/* <div className="project-info">
                  <small>{project.type}</small>
                  <h3>{project.name}</h3>
                </div> */}
                <div className="project-info">
                  <small>{project.type}</small>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section-container" id="contact">
          <div className="contact-box">
            <div className="section-label">LET'S CONNECT</div>
            <h2>
              Have an Idea? Let's{" "}
              <span className="gradient-text">Build It.</span>
            </h2>
            <p>
              Have a project in mind? Let's discuss how we can help turn your
              ideas into reality.
            </p>

            <a
              href="https://wa.me/94767439157?text=Hello%20LMAX%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              <Phone size={18} /> Chat on WhatsApp <ArrowRight size={18} />
            </a>

            <a href="mailto:suraj74max@gmail.com" className="secondary-button">
              <Mail size={18} /> Send Email
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <a href="#home" className="logo">
            <span className="logo-icon">
              <Code2 size={25} />
            </span>
            <span>
              LMAX<span className="purple-text">.</span>
              <small>SOLUTIONS</small>
            </span>
          </a>
          <p>Building tomorrow's digital solutions, today.</p>
          <div className="social-links">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 />
            </a>
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Globe />
            </a>
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Camera />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Users />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} LMAX Solutions. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
