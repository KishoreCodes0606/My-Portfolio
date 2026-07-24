import React from 'react';
import { motion } from 'framer-motion';
import { Recycle, Bot, PieChart, Layout, ShoppingCart, Calculator, Github } from 'lucide-react';

export default function Projects() {
  const projectsData = [
    {
      icon: <Recycle size={36} />,
      title: "AI Integrated LMS System",
      desc: "AI powered learning management system",
      github: "https://github.com/KishoreCodes0606/LMS-System.git"
    },
    {
      icon: <Bot size={36} />,
      title: "eCommerce Platform",
      desc: "Full-stack eCommerce solution",
      github: "https://github.com/KishoreCodes0606/E-Commerce-Platform.git"
    },
    {
      icon: <PieChart size={36} />,
      title: "Gas Booking System",
      desc: "Web based gas booking application",
      github: "https://github.com/KishoreCodes0606/Gas_Booking_System.git"
    },
    {
      icon: <Layout size={36} />,
      title: "My Portfolio",
      desc: "Personal website showcasing my skills and projects",
      github: "https://github.com/KishoreCodes0606/My-Portfolio.git"
    },
    {
      icon: <ShoppingCart size={36} />,
      title: "Netflix Clone",
      desc: "Frontend UI clone",
      github: "https://github.com/KishoreCodes0606/Netflix-Clone.git"
    },
    {
      icon: <Calculator size={36} />,
      title: "Calculator",
      desc: "Basic logic based calculator",
      github: "https://github.com/KishoreCodes0606/Calculator.git"
    }
  ];

  return (
    <section id="projects" class="section-wrapper">
      <div class="container">
        <motion.h2 
          class="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>

        <div class="cards-grid">
          {projectsData.map((project, index) => (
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
                {project.icon}
              </div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                class="app-card-btn"
              >
                <Github size={16} />
                <span>View on GitHub</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
