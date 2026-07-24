import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles, Code, Terminal, Layers } from 'lucide-react';

const roles = [
  "MERN Stack Developer",
  "Full Stack Web Engineer",
  "CS Undergraduate Student"
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
      }, 100);
    }

    if (!isDeleting && displayText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" class="hero">
      <div class="hero-content">
        <motion.div 
          class="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div class="hero-badge">
            <Sparkles size={16} />
            <span>Welcome to my Portfolio</span>
          </div>

          <h1 class="hero-title">
            Hi, I'm <span class="highlight">Utsav Kishore</span>
          </h1>

          <h2 style={{ fontSize: '26px', fontWeight: '600', marginBottom: '16px', height: '40px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--primary)' }}>I'm a </span>
            <span style={{ borderRight: '2px solid var(--primary)', paddingRight: '4px' }}>{displayText}</span>
          </h2>

          <p class="hero-subtitle">
            Focused on building end-to-end scalable web applications using modern MERN technologies, clean architecture, and AI-assisted workflows.
          </p>

          <div class="hero-buttons">
            <motion.a 
              href="#projects" 
              class="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>View Projects</span>
              <ArrowRight size={18} />
            </motion.a>

            <motion.a 
              href="/pdfs/resume_supreme.pdf" 
              download 
              class="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={18} />
              <span>Download Resume</span>
            </motion.a>
          </div>
        </motion.div>

        <motion.div 
          class="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div style={{ position: 'relative' }}>
            <motion.div 
              style={{
                position: 'absolute',
                top: '-20px',
                left: '-20px',
                right: '-20px',
                bottom: '-20px',
                borderRadius: '40px',
                background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                opacity: 0.2,
                filter: 'blur(30px)',
                zIndex: 0
              }}
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.2, 0.3, 0.2]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <img 
              src="/profilepic/profilepic.png" 
              alt="Utsav Kishore Ojha - Profile" 
              class="profile-photo"
              style={{ position: 'relative', zIndex: 1 }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
