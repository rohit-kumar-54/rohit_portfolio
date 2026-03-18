import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { ArrowDown } from "lucide-react";
import profileImg from "../assets/image.png";
import "./Hero.css";

/* ── Interactive grid that lights up cells on hover ── */
const HeroInteractiveGrid = () => {
  const [dims, setDims] = useState({ cols: 0, rows: 0 });

  useEffect(() => {
    const update = () =>
      setDims({
        cols: Math.ceil(window.innerWidth / 50) + 1,
        rows: Math.ceil(window.innerHeight / 50) + 1,
      });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const handleMouseOver = (e) => {
    const cell = e.target;
    if (!cell.classList.contains("grid-cell")) return;
    cell.classList.remove("lit");
    void cell.offsetWidth; // force reflow to restart animation
    cell.classList.add("lit");
  };

  return (
    <div
      className="interactive-grid"
      style={{ gridTemplateColumns: `repeat(${dims.cols}, 50px)` }}
      onMouseOver={handleMouseOver}
    >
      {Array.from({ length: dims.cols * dims.rows }).map((_, i) => (
        <div key={i} className="grid-cell" />
      ))}
    </div>
  );
};

const Hero = () => {
  const sectionRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const glow = glowRef.current;
    if (!section || !glow) return;

    const handleMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      glow.style.left = `${x}px`;
      glow.style.top = `${y}px`;
      glow.style.opacity = "1";
    };

    const handleMouseLeave = () => {
      glow.style.opacity = "0";
    };

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="hero-section section" ref={sectionRef} id="home">
      <div className="cursor-glow" ref={glowRef} />
      <HeroInteractiveGrid />
      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-text-wrapper"
        >
          <motion.h4
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="hero-greeting"
          >
            Hello, I am
          </motion.h4>
          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Rohit Kumar.
          </motion.h1>
          <motion.h2
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            I specialize in{" "}
            <span className="typewriter-text">
              <Typewriter
                options={{
                  strings: [
                    "Data Analysis.",
                    "Predictive Modeling.",
                    "Data Visualization.",
                    "Data-Driven Solutions.",
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 50,
                  deleteSpeed: 30,
                }}
              />
            </span>
          </motion.h2>
          <motion.p
            className="hero-desc"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 1.5,
                },
              },
            }}
            initial="hidden"
            animate="visible"
          >
            {"I'm a Data Analyst passionate about extracting actionable insights from complex datasets using Python and SQL to drive strategic business decisions."
              .split(" ")
              .map((word, index) => (
                <motion.span
                  key={index}
                  style={{ display: "inline-block", marginRight: "5px" }}
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.8, ease: "easeOut" },
                    },
                  }}
                >
                  {word}
                </motion.span>
              ))}
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.4 }}
          >
            <a href="mailto:rohitkum8509@gmail.com" className="btn-primary">
              Get In Touch
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        >
          <div className="hero-image-container">
            <div className="hero-image-glow" />
            <img src={profileImg} alt="Rohit Kumar" className="hero-image" />
          </div>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span className="scroll-text">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ArrowDown className="scroll-icon" size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
