import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

export default function Education() {
  const educationItems = [
    {
      degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
      institution: "Bengal College of Engineering & Technology",
      duration: "Aug 2023 – Jun 2027",
      detail: "CGPA: In Progress"
    },
    {
      degree: "Senior Secondary (Class XII)",
      institution: "Delhi Public School",
      duration: "2023",
      detail: "Percentage: 73.2%"
    },
    {
      degree: "Secondary (Class X)",
      institution: "Delhi Public School",
      duration: "2021",
      detail: "Percentage: 83.4%"
    }
  ];

  return (
    <section id="education" class="section-wrapper">
      <div class="container">
        <motion.h2 
          class="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Education
        </motion.h2>

        <div class="education-timeline">
          {educationItems.map((item, index) => (
            <motion.div 
              key={index} 
              class="timeline-item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div class="timeline-marker"></div>
              <div class="timeline-content">
                <h3>{item.degree}</h3>
                <p class="institution">{item.institution}</p>
                <p class="duration">{item.duration}</p>
                <p class="detail">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
