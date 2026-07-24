import React from 'react';
import { motion } from 'framer-motion';
import { Code, Monitor, Server, Database, GitBranch, Palette, Brain } from 'lucide-react';

export default function Skills() {
  const skillsData = [
    {
      icon: <Code size={36} />,
      title: "Programming Languages",
      desc: "C, Python, Java, TypeScript"
    },
    {
      icon: <Monitor size={36} />,
      title: "Frontend Development",
      desc: "HTML, CSS, Tailwind CSS, JavaScript, React.js, Next.js"
    },
    {
      icon: <Server size={36} />,
      title: "Backend Development",
      desc: "Node.js, Express.js, MongoDB"
    },
    {
      icon: <Database size={36} />,
      title: "Database Management",
      desc: "SQL, PostgreSQL"
    },
    {
      icon: <GitBranch size={36} />,
      title: "Version Control & Tools",
      desc: "Git, GitHub, Redux Toolkit"
    },
    {
      icon: <Palette size={36} />,
      title: "Design & Productivity Tools",
      desc: "Figma, Canva, Adobe Express, WordPress, Antigravity"
    },
    {
      icon: <Brain size={36} />,
      title: "Core Computer Science",
      desc: "Computer Networks, Operating Systems, DBMS"
    }
  ];

  return (
    <section id="skills" class="section-wrapper">
      <div class="container">
        <motion.h2 
          class="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Skills
        </motion.h2>

        <div class="cards-grid">
          {skillsData.map((skill, index) => (
            <motion.div 
              key={index} 
              class="app-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div class="app-card-icon">
                {skill.icon}
              </div>
              <h3>{skill.title}</h3>
              <p>{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
