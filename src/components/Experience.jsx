import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar } from "lucide-react";
import "./Experience.css";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);
  const itemRef = useRef(null);
  const headerRef = useRef(null);

  const handleCardClick = () => {
    window.open(
      "https://drive.google.com/drive/u/4/folders/1oew2ZKLlGFMZ3ZinESZmsx5-sP33sukx",
      "_blank"
    );
  };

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
      }
    );

    gsap.fromTo(
      itemRef.current,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      },
    );
  }, []);

  return (
    <section
      className="experience-section section"
      id="experience"
      ref={sectionRef}
    >
      {/* Background Animations */}
      <div className="exp-bg-animation">
        {/* Soft Aurora Glows */}
        <div className="exp-glow exp-glow-1"></div>
        <div className="exp-glow exp-glow-2"></div>

        {/* NEW: Converging Technical Lines */}
        <svg
          className="tech-lines-bg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Static Background Tracks */}
          <g className="static-lines">
            <path d="M 5,0     L 5,85     A 0 0 0 0 0 99.5,85 L 99.5,0 A 0 0 0 0 50 ,95   L 80,0" />
            <path d="M 7.09,0  L 7.09,75  A 0 0 0 0 0 97,75 L 97,0 A 0 0 0 0 50 82,95   L 82,0" />
            <path d="M 9.11,0  L 9.11,65  A 0 0 0 0 0 95,65 L 95,0 A 0 0 0 0 50 84,95   L 84,0" />
            <path d="M 11.2,0  L 11.2,55  A 0 0 0 0 0 93,55 L 93,0 A 0 0 0 0 50 86,95 L 86,0" />
            <path d="M 13.2,0  L 13.2,45  A 0 0 0 0 0 91,45 L 91,0 A 0 0 0 0 50 88,95 L 88,0" />
            <path d="M 15.3,0  L 15.3,35  A 0 0 0 0 0 89,35 L 89,0 A 0 0 0 0 50 90,95 L 90,0" />
            <path d="M 17.3,0  L 17.3,25  A 0 0 0 0 0 87,25 L 87,0 A 0 0 0 0 50 50,95 L 92,0" />
            <path d="M 19.36,0 L 19.36,20 A 0 0 0 0 0 85,20 L 85,0  A 0 0 0 0 50 50,95 L 94,0" />
            <path d="M 21.45,0 L 21.45,15 A 0 0 0 0 0 83,15  L 83,0 A 0 0 0 0 50 50,95 L 40,0" />
            <path d="M 23.5,0  L 23.5,10  A 0 0 0 0 0 81,10  L 81,0  A 0 0 0 0 50 50,95 L 40,0" />
            <path d="M 25.5,0  L 25.5,5   A 0 0 0 0 0 79,5   L 79,0  A 0 0 0 0 50 50,95  L 40,0" />
          </g>
          {/* Animated Data Pulses */}
          <g className="animated-lines">
            <path d="M 5,0     L 5,85     A 0 0 0 0 0 99.5,85 L 99.5,0 A 0 0 0 0 50 ,95   L 80,0" pathLength="0.5" />
            <path d="M 7.09,0  L 7.09,75  A 0 0 0 0 0 97,75 L 97,0 A 0 0 0 0 50 82,95   L 82,0" pathLength="1" />
            <path d="M 9.11,0  L 9.11,65  A 0 0 0 0 0 95,65 L 95,0 A 0 0 0 0 50 84,95   L 84,0" pathLength="1" />
            <path d="M 11.2,0  L 11.2,55  A 0 0 0 0 0 93,55 L 93,0 A 0 0 0 0 50 86,95 L 86,0" pathLength="1" />
            <path d="M 13.2,0  L 13.2,45  A 0 0 0 0 0 91,45 L 91,0 A 0 0 0 0 50 88,95 L 88,0" pathLength="1" />
            <path d="M 15.3,0  L 15.3,35  A 0 0 0 0 0 89,35 L 89,0 A 0 0 0 0 50 90,95 L 90,0" pathLength="1" />
            <path d="M 17.3,0  L 17.3,25  A 0 0 0 0 0 87,25 L 87,0 A 0 0 0 0 50 50,95 L 92,0" pathLength="1" />
            <path d="M 19.36,0 L 19.36,20 A 0 0 0 0 0 85,20 L 85,0  A 0 0 0 0 50 50,95 L 94,0" pathLength="1" />
            <path d="M 21.45,0 L 21.45,15 A 0 0 0 0 0 83,15  L 83,0 A 0 0 0 0 50 50,95 L 40,0" pathLength="1" />
            <path d="M 23.5,0  L 23.5,10  A 0 0 0 0 0 81,10  L 81,0  A 0 0 0 0 50 50,95 L 40,0" pathLength="1" />
            <path d="M 25.5,0  L 25.5,5   A 0 0 0 0 0 79,5   L 79,0  A 0 0 0 0 50 50,95  L 40,0" pathLength="1" />
          </g>
        </svg>
      </div>

      <div className="container">
        <h2 className="section-title" ref={headerRef}>
          <span>02.</span> Training
        </h2>

        <div className="experience-container">
          <div className="timeline-item" ref={itemRef}>
            <div className="timeline-dot"></div>

            <div
              className="experience-card glass"
              onClick={handleCardClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleCardClick();
                }
              }}
            >
              <div className="experience-header">
                <div className="role-company">
                  <h3 className="role">Summer Training in C++ & DSA</h3>
                  <div className="company-link">
                    <span className="company">@ CSE PATHSHALA</span>
                  </div>
                </div>

                <div className="experience-meta">
                  <div className="meta-item">
                    <Calendar size={16} />
                    <span>Jun 2025 - Jul 2025</span>
                  </div>
                </div>
              </div>

              <ul className="experience-details">
                <li>Developed a Student Record System in C++ to manage student details efficiently.</li>
                <li>Implemented features to add, display, and search student records using a menu-driven program structure.</li>
                <li>Used complex C++ concepts such as structures, arrays, and functions for optimal data handling.</li>
                <li>Strengthened problem-solving, logical thinking, and coding skills through intensive assignments.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
