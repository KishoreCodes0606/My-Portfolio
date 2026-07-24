import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Terminal, GraduationCap, MapPin, Zap, Layers } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: <GraduationCap size={22} />, label: "Education", value: "B.Tech CSE" },
    { icon: <Zap size={22} />, label: "Focus", value: "MERN Stack Development" },
    { icon: <Layers size={22} />, label: "Specialization", value: "Scalable Web Solutions" },
    { icon: <MapPin size={22} />, label: "Status", value: "Open for Opportunities" }
  ];

  const highlights = [
    {
      icon: <Code2 size={24} />,
      title: "Full-Stack Web Development",
      description: "Building responsive frontends and robust web applications"
    },
    {
      icon: <Database size={24} />,
      title: "API & Database Integration",
      description: "Designing RESTful APIs with MongoDB and SQL databases"
    },
    {
      icon: <Terminal size={24} />,
      title: "Problem Solving & Logic",
      description: "Applying core computer science principles and clean code practices"
    }
  ];

  return (
    <section id="about" class="section-wrapper">
      <div class="container">
        <motion.h2 
          class="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.h2>

        {/* Balanced 4-Column Stats Banner */}
        <motion.div 
          class="about-stats-grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              class="about-highlight-card"
              style={{
                background: 'rgba(37, 99, 235, 0.04)',
                border: '1px solid rgba(37, 99, 235, 0.12)',
                borderRadius: '16px',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px'
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'var(--primary)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {stat.icon}
              </div>
              <div>
                <span style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', opacity: 0.7, letterSpacing: '0.5px' }}>
                  {stat.label}
                </span>
                <h4 style={{ fontSize: '15px', fontWeight: '700', marginTop: '2px' }}>
                  {stat.value}
                </h4>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Interactive Layout Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '32px',
          alignItems: 'stretch'
        }} class="about-grid">
          
          {/* Main Text Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              background: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '24px',
              padding: '36px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}
            class="about-card-left"
          >
            <div style={{
              position: 'absolute',
              top: '0',
              left: '0',
              width: '6px',
              height: '100%',
              background: 'linear-gradient(to bottom, var(--primary), var(--accent))'
            }} />

            <div class="about-text" style={{ textAlign: 'left', maxWidth: '100%' }}>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{ fontSize: '16px', lineHeight: '1.8', marginBottom: '20px' }}
              >
                I'm <strong>Utsav Kishore Ojha</strong>, a third-year B.Tech CSE student focused on building end-to-end software solutions using modern development practices and AI-assisted workflows. I work across the full stack, developing web applications using HTML, CSS, JavaScript, React.js, and backend technologies with API integration.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                style={{ fontSize: '16px', lineHeight: '1.8', marginBottom: '20px' }}
              >
                I actively use AI-assisted development tools (ChatGPT, GitHub Copilot) to accelerate coding, debugging, and testing, improving development efficiency and iteration speed. I am comfortable with the complete development lifecycle—from designing and building to testing and deployment.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                style={{ fontSize: '16px', lineHeight: '1.8', marginBottom: '0' }}
              >
                I am seeking opportunities where I can contribute as a developer, apply my problem-solving skills, and continue improving through hands-on experience.
              </motion.p>
            </div>
          </motion.div>

          {/* Right Highlights Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              justifyContent: 'space-between'
            }}
          >
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02, x: 5 }}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '20px',
                  padding: '24px',
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.05)',
                  display: 'flex',
                  gap: '16px',
                  alignItems: 'flex-start',
                  flex: 1
                }}
                class="about-highlight-card"
              >
                <div style={{
                  padding: '12px',
                  borderRadius: '14px',
                  background: 'rgba(37, 99, 235, 0.1)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {item.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '6px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '14px', opacity: 0.8, lineHeight: '1.5', margin: 0 }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
