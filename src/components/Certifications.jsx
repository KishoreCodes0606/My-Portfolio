import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, ShieldCheck, Cpu, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const certsData = [
    {
      icon: <GraduationCap size={36} />,
      title: "Web Development Fundamentals",
      org: "Educative",
      pdf: "/pdfs/educative web dev cer.pdf"
    },
    {
      icon: <Award size={36} />,
      title: "Technoverse 2026",
      org: "Cognizant",
      pdf: "/pdfs/participation-cert-ce43c780.pdf"
    },
    {
      icon: <ShieldCheck size={36} />,
      title: "Cyber Job Simulation",
      org: "Deloitte",
      pdf: "/pdfs/deloitte.pdf"
    },
    {
      icon: <Cpu size={36} />,
      title: "Introduction to Artificial Intelligence",
      org: "Infosys Springboard",
      pdf: "/pdfs/47c74949-0926-40ce-95e2-c54beb7e2a95.pdf"
    }
  ];

  return (
    <section id="certifications" class="section-wrapper">
      <div class="container">
        <motion.h2 
          class="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Certifications & Achievements
        </motion.h2>

        <div class="cards-grid">
          {certsData.map((cert, index) => (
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
                {cert.icon}
              </div>
              <h3>{cert.title}</h3>
              <p>{cert.org}</p>
              <a 
                href={cert.pdf} 
                target="_blank" 
                rel="noopener noreferrer" 
                class="app-card-btn"
              >
                <ExternalLink size={16} />
                <span>View Certificate</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
