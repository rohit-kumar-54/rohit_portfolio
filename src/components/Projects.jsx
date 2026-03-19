import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Folder, Github } from "lucide-react";
import "./Projects.css";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    // Animate the main section heading
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      },
    );
  }, []);

  const projectList = [
    {
      title: "Crime Data Analysis",
      date: "May 2025",
      desc: "Performed comprehensive EDA on a real-world crime dataset. Analyzed crime trends through temporal, categorical, demographic, and geographic visualizations. Delivered actionable insights supporting data-driven crime prevention.",
      techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      link: "https://github.com/rohit-kumar-54/Crime_Analysis_Project",
      github: "https://github.com/rohit-kumar-54/Crime_Analysis_Project",
    },
    {
      title: "Sales Analytics | Blinkit",
      date: "Apr 2025",
      desc: "Developed an interactive Sales Dashboard to analyze performance across outlet types, product categories, and locations. Identified key insights like peak sales periods and Tier 3 city contributions.",
      techStack: ["MS Excel", "Pivot Tables", "Data Visualization"],
      link: "https://www.linkedin.com/posts/rohit-kr-_exceldashboard-salesanalytics-datavisualization-activity-7316833822312935424-nu7_?utm_source=share&utm_medium=member_desktop&rcm=ACoAAES_F90BL57vy9PIMBWyxUAQiF7ZX8K1V3s",
      github: "#",
    },
    {
      title: "E-Commerce Sales Analysis",
      date: "Apr 2025",
      desc: "Processed and analyzed raw sales data to identify trends and customer behavior. Built an interactive dashboard to visualize order patterns and top-performing demographic segments.",
      techStack: ["MS Excel", "Dashboarding", "Data Modeling"],
      link: "https://www.linkedin.com/posts/rohit-kr-_datascience-ecommerceanalytics-powerbi-activity-7313791030082916352-ZTO5?utm_source=share&utm_medium=member_desktop&rcm=ACoAAES_F90BL57vy9PIMBWyxUAQiF7ZX8K1V3s",
      github: "#",
    },
  ];

  const handleMouseMove = (e) => {
    const cards = document.getElementsByClassName("project-card");
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    }
  };

  // Framer Motion variants for the staggered container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Delay between each card appearing
      },
    },
  };

  // Framer Motion variants for individual cards
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      className="projects-section section"
      id="projects"
      ref={sectionRef}
    >
      {/* Background Ambient Glows & Pattern */}
      <div className="projects-bg-glows">
        <div className="projects-pattern-overlay"></div>
        <div className="proj-glow proj-glow-1"></div>
        <div className="proj-glow proj-glow-2"></div>
      </div>

      <div className="container">
        <h2 className="section-title" ref={headerRef}>
          <span>03.</span> Featured Projects
        </h2>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          onMouseMove={handleMouseMove}
        >
          {projectList.map((project, idx) => (
            <motion.div
              className="project-card"
              key={idx}
              variants={cardVariants}
            >
              <div className="project-content">
                {/* Icons Header */}
                <div className="project-header-top">
                  <div className="folder-icon">
                    <Folder size={32} strokeWidth={1.5} />
                  </div>
                  <div className="project-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Repository"
                    >
                      <Github size={22} />
                    </a>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="External Link"
                    >
                      <ExternalLink size={22} />
                    </a>
                  </div>
                </div>

                {/* Title & Date */}
                <h3 className="project-title">{project.title}</h3>
                <div className="project-date">{project.date}</div>

                {/* Description */}
                <div className="project-desc">
                  <p>{project.desc}</p>
                </div>

                {/* Tech Chips */}
                <ul className="project-tech-list">
                  {project.techStack.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
