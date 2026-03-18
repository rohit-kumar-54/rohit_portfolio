import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Terminal, Database, Layout, Lightbulb, Download } from 'lucide-react';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(headerRef.current, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  const techCategories = [
    {
      title: "Core Languages",
      icon: <Terminal className="bento-icon" size={24} />,
      items: [
        { name: "Python", icon: "devicon-python-plain colored" },
        { name: "C++", icon: "devicon-cplusplus-plain colored" },
        { name: "C", icon: "devicon-c-plain colored" },
        { name: "SQL", icon: "devicon-azuresql-plain colored" }
      ],
      delay: 0.1
    },
    {
      title: "Data Magic",
      icon: <Database className="bento-icon" size={24} />,
      items: [
        { name: "Pandas", icon: "devicon-pandas-plain colored" },
        { name: "NumPy", icon: "devicon-numpy-plain colored" },
        { name: "Scikit-Learn", icon: "devicon-scikitlearn-plain colored" }
      ],
      delay: 0.2
    },
    {
      title: "Tools & BI",
      icon: <Layout className="bento-icon" size={24} />,
      items: [
        { name: "VS Code", icon: "devicon-vscode-plain colored" },
        { name: "MySQL", icon: "devicon-mysql-plain colored" },
        { name: "Git", icon: "devicon-git-plain colored" }
      ],
      delay: 0.3
    },
    {
      title: "The Human Element",
      icon: <Lightbulb className="bento-icon" size={24} />,
      items: [
        { name: "Problem Solving", icon: null },
        { name: "Adaptability", icon: null },
        { name: "Leadership", icon: null },
        { name: "Team Work", icon: null }
      ],
      delay: 0.4
    }
  ];

  return (
    <section className="about-section section" ref={sectionRef} id="about">
      {/* Decorative Grid Patches */}
      <div className="about-grid-patch top-right"></div>
      <div className="about-grid-patch bottom-left"></div>

      {/* --- NEW: Animated Background Elements --- */}
      <div className="bg-animation-container">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>
      
      {/* Existing Content */}
      <div className="container">
        <div className="about-header" ref={headerRef}>
          <h2 className="section-title">
            <span>01.</span> About Me
          </h2>
          <p className="about-subtitle">
            I am a Data Analyst driven by uncovering hidden patterns in complex datasets. 
            Starting with C++ logic, I naturally transitioned into Data Science where I now leverage Python and SQL 
            to solve real-world problems and build structured, insights-driven applications.
          </p>

          <a
            href="/rohit_cv.pdf"
            download="Rohit_Kumar_CV.pdf"
            className="cv-download-btn"
          >
            <Download size={18} />
            Download CV
          </a>
        </div>
        
        <div className="tech-categories-wrapper">
          {techCategories.map((category, idx) => (
            <div key={idx} className="tech-category-section">
              <div className="category-header">
                {category.icon}
                <h3 className="category-title">{category.title}</h3>
              </div>
              
              <div className="bento-grid">
                {category.items.map((item, itemIdx) => (
                  <motion.div 
                    key={itemIdx} 
                    className="bento-card glass small-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: category.delay + (itemIdx * 0.05), ease: "easeOut" }}
                    whileHover={{ y: -5, scale: 1.05 }}
                  >
                    <div className="bento-card-inner center-content">
                      {item.icon && <i className={`${item.icon} tech-icon-large`}></i>}
                      <span className="tech-name">{item.name}</span>
                      <div className="bento-glow" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;