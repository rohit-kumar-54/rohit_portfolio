import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, ExternalLink, Database, BarChart, Terminal, PieChart } from 'lucide-react';
import './Education.css';

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
  const sectionRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(listRef.current.children,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 0.6,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      }
    );
  }, []);

  const educations = [
    {
      institution: "Lovely Professional University",
      location: "Punjab, India",
      degree: "Bachelor of Technology - Computer Science and Engineering",
      score: "CGPA: 7.66",
      period: "Aug 2023 - Present"
    },
    {
      institution: "R.J.S College",
      location: "Dighwara (Saran), Bihar",
      degree: "Intermediate",
      score: "Percentage: 80.40%",
      period: "Apr 2020 - Mar 2022"
    },
    {
      institution: "A.N.D Public School",
      location: "Chapra (Saran), Bihar",
      degree: "Matriculation",
      score: "Percentage: 87.80%",
      period: "Apr 2019 - Mar 2020"
    }
  ];

  // Enhanced Certifications Data matching the user's new card design
  const certsInfo = [
    {
      title: "Build AI-Powered Excel Dashboards",
      issuer: "WSCUBE TECH",
      date: "Dec 2025",
      colorHint: "orange",
      credentialId: "wscube-ai-dash-88",
      link: "https://www.wscubetech.com/verify-certificate/QNWUWWS2025M3016052131"
    },
    {
      title: "Microsoft Power BI (Self Learning)",
      issuer: "Skill Course",
      date: "Dec 2025",
      colorHint: "cyan",
      credentialId: "pbi-sc-2025-01",
      link: "https://exam.skillcourse.in/student/view_certificate?uid=SC-78C46EBC7C"
    },
    {
      title: "Python (Basic)",
      issuer: "HackerRank",
      date: "Nov 2025",
      colorHint: "green",
      credentialId: "f581447a167a",
      link: "https://www.hackerrank.com/certificates/cea4412ec816"
    },
    {
      title: "50 days of Coding Badge",
      issuer: "LeetCode",
      date: "Dec 2024",
      colorHint: "cyan",
      credentialId: "leetcode-50-days",
      link: "https://leetcode.com/medal/?showImg=0&id=9593753&isLevel=false"
    }
  ];

  return (
    <section className="education-section section" id="education" ref={sectionRef}>
      
      {/* Background Animated Data Science Theme */}
      <div className="edu-bg-animation">
        <div className="edu-glow edu-glow-1"></div>
        <div className="edu-glow edu-glow-2"></div>
        
        {/* NEW: Data Science Analytical Graphs */}
        <div className="ds-graphs-bg">
          <svg viewBox="0 0 1000 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            
            {/* Background Grid Lines (Graph Paper effect) */}
            <g className="graph-grid">
              <line x1="0" y1="100" x2="1000" y2="100" />
              <line x1="0" y1="200" x2="1000" y2="200" />
              <line x1="0" y1="300" x2="1000" y2="300" />
              <line x1="0" y1="400" x2="1000" y2="400" />
              <line x1="0" y1="500" x2="1000" y2="500" />
            </g>

            {/* Animated Bar Chart (Right Side) */}
            <g className="bar-chart">
              <rect x="750" y="300" width="30" height="200" className="bar bar-1" />
              <rect x="800" y="200" width="30" height="300" className="bar bar-2" />
              <rect x="850" y="100" width="30" height="400" className="bar bar-3" />
              <rect x="900" y="250" width="30" height="250" className="bar bar-4" />
            </g>

            {/* Glowing Analytical Line Graph */}
            <g className="line-graph">
              {/* The glowing line curve */}
              <path 
                d="M 0,500 C 150,500 250,200 400,300 S 600,100 800,250 S 950,50 1000,150" 
                className="trend-line glow-cyan" 
              />
              
              {/* Secondary faint comparative line */}
              <path 
                d="M 0,400 C 200,450 300,100 500,200 S 700,400 900,150 S 980,200 1000,300" 
                className="trend-line faint-green" 
              />
              
              {/* Data points on the primary curve */}
              <circle cx="150" cy="385" r="5" className="data-point point-1" />
              <circle cx="400" cy="300" r="5" className="data-point point-2" />
              <circle cx="650" cy="120" r="6" className="data-point point-3" />
              <circle cx="800" cy="250" r="7" className="data-point point-4" />
            </g>

            {/* Animated Graph Cursor/Scanner */}
            <g className="scanner-line">
              <line x1="0" y1="0" x2="0" y2="600" className="scanner" />
              <polygon points="-5,0 5,0 0,10" className="scanner-head pointer" />
              <polygon points="-5,600 5,600 0,590" className="scanner-head pointer" />
            </g>

          </svg>
        </div>

        {/* NEW: Data Science Tools Watermark */}
        <div className="ds-tools-watermark">
          <Terminal size={56} strokeWidth={1} />
          <Database size={56} strokeWidth={1} />
          <BarChart size={56} strokeWidth={1} />
          <PieChart size={56} strokeWidth={1} />
        </div>
      </div>

      <div className="container" ref={listRef}>
        <h2 className="section-title">
          <span>04.</span> Education
        </h2>
        
        <div className="education-grid">
          <div className="edu-timeline">
            {educations.map((edu, idx) => (
              <div className="edu-item" key={idx}>
                <div className="edu-icon">
                  <GraduationCap size={20} />
                </div>
                <div className="edu-content glass">
                  <h3 className="institution">{edu.institution}</h3>
                  <div className="degree-info">
                    <span className="degree">{edu.degree}</span>
                    <span className="dot">•</span>
                    <span className="score">{edu.score}</span>
                  </div>
                  <div className="edu-meta">
                    <span className="period">{edu.period}</span>
                    <span className="location">{edu.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- NEW: Separated Certifications Section --- */}
        <div className="certifications-section">
          <h2 className="section-title mt-5">
            <span>05.</span> <Award size={28} className="cert-header-icon" /> Certifications & Achievements
          </h2>
          
          <div className="cert-grid">
            {certsInfo.map((cert, i) => (
              <div className={`cert-card ${cert.colorHint}`} key={i}>
                <div className="cert-card-top-glow"></div>
                <div className="cert-card-header">
                  <div className="cert-icon-box">
                    <Award size={20} className="cert-card-icon" />
                  </div>
                  <span className="cert-date-pill">{cert.date}</span>
                </div>
                
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">Issued by <span>{cert.issuer}</span></p>
                
                <div className="cert-credential">
                  <span className="cred-label">Credential ID</span>
                  <span className="cred-id">{cert.credentialId}</span>
                </div>
                
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-view-btn">
                  View Certificate <ExternalLink size={16} className="btn-icon" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
