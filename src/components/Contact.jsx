import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Linkedin, Github, Send, CheckCircle, AlertCircle, MapPin } from 'lucide-react';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

// ⚠️ Replace this with your own Web3Forms access key from https://web3forms.com/
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const Contact = () => {
  const sectionRef = useRef(null);
  const headerRef  = useRef(null);

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    );
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          ...formData,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputVariants = {
    focus: { scale: 1.01, borderColor: 'rgba(59,130,246,0.6)' },
  };

  return (
    <section className="contact-section section" id="contact" ref={sectionRef}>

      {/* Background glows */}
      <div className="contact-bg">
        <div className="contact-glow contact-glow-1"></div>
        <div className="contact-glow contact-glow-2"></div>
        <div className="contact-grid-pat"></div>
      </div>

      <div className="container">
        <h2 className="section-title text-center" ref={headerRef}>
          <span>07.</span> Get In Touch
        </h2>
        <p className="contact-sub">
          I'm currently open to new opportunities in Software Engineering &amp; Data Analytics.
          Whether you have a question or just want to say hi — my inbox is always open!
        </p>

        <div className="contact-layout">

          {/* -------- LEFT: Info -------- */}
          <div className="contact-info">
            <h3 className="info-heading">Let's Talk</h3>
            <p className="info-text">
              Feel free to reach out for collaborations, internship opportunities, or just a quick chat.
              I'll get back to you as soon as possible.
            </p>

            <div className="info-items">
              <a href="mailto:rohitkum8509@gmail.com" className="info-item">
                <div className="info-icon"><Mail size={20} /></div>
                <div>
                  <p className="info-label">Email</p>
                  <p className="info-value">rohitkum8509@gmail.com</p>
                </div>
              </a>
              <div className="info-item">
                <div className="info-icon"><MapPin size={20} /></div>
                <div>
                  <p className="info-label">Location</p>
                  <p className="info-value">Punjab, India</p>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a href="https://github.com/rohit-kumar-54" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-btn">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/rohit-kr-" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-btn">
                <Linkedin size={20} />
              </a>
              <a href="mailto:rohitkum8509@gmail.com" aria-label="Email" className="social-btn">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* -------- RIGHT: Form -------- */}
          <motion.form
            className="contact-form glass"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <motion.input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Rohit Kumar"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  whileFocus={inputVariants.focus}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <motion.input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  whileFocus={inputVariants.focus}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <motion.input
                id="subject"
                type="text"
                name="subject"
                placeholder="Internship Inquiry / Collaboration / Hello"
                required
                value={formData.subject}
                onChange={handleChange}
                whileFocus={inputVariants.focus}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <motion.textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Your message here..."
                required
                value={formData.message}
                onChange={handleChange}
                whileFocus={inputVariants.focus}
              />
            </div>

            <motion.button
              type="submit"
              className="submit-btn"
              disabled={status === 'loading'}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {status === 'loading' ? (
                <span className="btn-inner"><span className="dot-spin" />Sending…</span>
              ) : (
                <span className="btn-inner"><Send size={18} /> Send Message</span>
              )}
            </motion.button>

            <AnimatePresence>
              {status === 'success' && (
                <motion.div
                  className="form-feedback success"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                >
                  <CheckCircle size={18} /> Message sent! I'll reply soon.
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  className="form-feedback error"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                >
                  <AlertCircle size={18} /> Something went wrong. Try emailing directly.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>

        </div>

        <div className="footer-credits">
          <p>Designed &amp; Built by Rohit Kumar</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
